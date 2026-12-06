"""Render the wide hero plate and bake its thin-disk intersections.

Requires NumPy and Pillow. Run from the repository root. Each opaque RGB tile
stores a logarithmic radius and a 16-bit azimuth. A zero radius means no hit.
The camera and the disk bounds match the black-hole.webp plate.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


PLATE_SIZE = (1440, 864)
MAP_SIZE = (800, 480)
VIEW_HALF_WIDTH = 1.92
STEP = 0.011
CAMERA_INCLINATION = np.deg2rad(5.2)
CAMERA_ROLL = np.deg2rad(-13)
INNER_RADIUS = 5.35
OUTER_RADIUS = 51.0
SHADOW_RADIUS = 0.325


def trace_disk(width, height):
    spacing = 2 * VIEW_HALF_WIDTH / width
    screen_x, screen_y = np.meshgrid(
        (np.arange(width, dtype=np.float32) + 0.5 - width / 2) * spacing,
        (np.arange(height, dtype=np.float32) + 0.5 - height / 2) * spacing,
    )
    x = screen_x * np.cos(CAMERA_ROLL) + screen_y * np.sin(CAMERA_ROLL)
    y = screen_y * np.cos(CAMERA_ROLL) - screen_x * np.sin(CAMERA_ROLL)
    screen_radius = np.hypot(x, y)
    dx = x / np.maximum(screen_radius, 0.0001)
    dy = -y / np.maximum(screen_radius, 0.0001)
    sin_i, cos_i = np.sin(CAMERA_INCLINATION), np.cos(CAMERA_INCLINATION)
    disk_phase = np.mod(np.arctan2(-sin_i, dy * cos_i), np.pi)
    crossings = np.stack([disk_phase + order * np.pi for order in range(3)])
    radii = np.zeros_like(crossings, dtype=np.float32)
    impact = np.maximum(screen_radius / SHADOW_RADIUS * 3 * np.sqrt(3), 0.16)
    active = np.arange(width * height)
    inverse_r = np.zeros(active.size, dtype=np.float32)
    velocity = (1 / impact).ravel()
    phases = crossings.reshape(3, -1)
    hits = radii.reshape(3, -1)

    # M = 1. Leapfrog integrates u'' = 3u² - u, with u = 1/r.
    # The equatorial crossing angles are known from the ray's orbital plane.
    for step in range(int(3 * np.pi / STEP) + 1):
        angle = step * STEP
        velocity += 0.5 * STEP * inverse_r * (3 * inverse_r - 1)
        next_u = inverse_r + STEP * velocity
        survives = (next_u > 0) & (next_u < 0.5)
        for order, target in enumerate(phases):
            phase = target[active]
            crossing = survives & (phase >= angle) & (phase < angle + STEP)
            fraction = (phase[crossing] - angle) / STEP
            hit = inverse_r[crossing] + fraction * (next_u[crossing] - inverse_r[crossing])
            hits[order, active[crossing]] = 1 / np.maximum(hit, 0.00001)
        active = active[survives]
        if active.size == 0:
            break
        inverse_r = next_u[survives]
        velocity = velocity[survives] + 0.5 * STEP * inverse_r * (3 * inverse_r - 1)

    azimuth = np.arctan2(
        cos_i * np.cos(crossings) - dy * sin_i * np.sin(crossings),
        dx * np.sin(crossings),
    )
    return radii, azimuth, screen_x, screen_y, screen_radius, dx


def pack_hits(radii, azimuth):
    inside = (radii >= INNER_RADIUS) & (radii <= OUTER_RADIUS)
    radius_bytes = np.rint(1 + 254 * np.log(np.maximum(radii, INNER_RADIUS) / INNER_RADIUS)
                           / np.log(OUTER_RADIUS / INNER_RADIUS))
    angle_bits = np.rint((azimuth / (2 * np.pi) + 0.5) * 65535).astype(np.uint16)
    tiles = np.stack((radius_bytes, angle_bits >> 8, angle_bits & 255), axis=-1)
    tiles = np.where(inside[..., None], tiles, 0).astype(np.uint8)
    return Image.fromarray(np.concatenate((tiles[0], tiles[1]), axis=1))


def smoothstep(start, end, value):
    blend = np.clip((value - start) / (end - start), 0, 1)
    return blend * blend * (3 - 2 * blend)


def render_plate():
    radii, azimuth, screen_x, screen_y, screen_radius, ray_x = trace_disk(*PLATE_SIZE)
    light = np.zeros((*screen_x.shape, 3), dtype=np.float32)
    transmission = np.ones_like(screen_x)
    for order, (radius, angle) in enumerate(zip(radii, azimuth)):
        rim = smoothstep(5.35, 6.8, radius)
        outer_edge = 1 - smoothstep(18, 30, radius)
        radial = (6.2 / np.maximum(radius, 5.35)) ** 1.48
        turbulence = 0.84 + 0.08 * np.cos(angle * 3 + radius * 0.3)
        turbulence += 0.045 * np.sin(angle * 7 - radius * 0.38)
        turbulence += 0.025 * np.sin(angle * 13 + radius * 1.2)
        filaments = 0.64 + 0.13 * np.cos(radius * 3.6 + 0.32 * np.sin(angle * 6 + radius * 0.18))
        filaments += 0.04 * np.sin(radius * 7.3 + angle * 3)
        beaming = np.clip(1.05 - ray_x * 0.39 * radial ** 0.16, 0.48, 1.55) ** 3
        emission = rim * outer_edge * radial * turbulence * filaments * beaming * transmission
        emission *= (6.9, 3.9, 2.1)[order]
        blue = np.clip(0.77 + 0.22 * ray_x + 0.12 * (1 - radial), 0, 1)
        color = np.stack((0.88 - 0.42 * blue, 0.95 - 0.21 * blue, 1 + 0.14 * blue), axis=-1)
        light += emission[..., None] * color
        transmission *= 1 - rim * outer_edge * 0.24

    photon_ring = np.exp(-((screen_radius - SHADOW_RADIUS) / 0.0035) ** 2)
    light += (photon_ring * 0.17 * (1 - 0.42 * ray_x))[..., None] * (0.31, 0.58, 1.0)
    source = Image.fromarray(np.uint8(np.clip(light.max(axis=-1) * 0.3, 0, 1) * 255))
    for radius, strength in ((2, 0.4), (9, 0.34), (24, 0.24), (47, 0.12)):
        blur = np.asarray(source.filter(ImageFilter.GaussianBlur(radius)), dtype=np.float32) / 255
        light += blur[..., None] * strength * np.array((0.13, 0.33, 1.0))

    rgb = (1 - np.exp(-np.maximum(light, 0))) ** 0.53
    shadow = (1 - smoothstep(0.322, 0.328, screen_radius)) * (1 - 0.65 * rgb.max(axis=-1))
    alpha = np.maximum(rgb.max(axis=-1), shadow * 0.99)
    color = np.divide(rgb, alpha[..., None], out=np.zeros_like(rgb), where=alpha[..., None] > 0.003)
    return Image.fromarray(np.uint8(np.clip(np.dstack((color, alpha)), 0, 1) * 255 + 0.5))


if __name__ == "__main__":
    assets = Path("app/assets")
    render_plate().save(assets / "black-hole.webp", quality=85, method=6)
    radii, azimuth, *_ = trace_disk(*MAP_SIZE)
    pack_hits(radii[:2], azimuth[:2]).save(assets / "black-hole-disk-map.png", optimize=True)
