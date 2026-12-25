"""Weapons and shields. Each is a separate part held in a hand or strapped to a forearm."""

import math

from mathutils import Matrix, Vector

from .emblem import build_emblem
from .materials import Palette
from .mesh import Builder, frame


def build_weapon(b: Builder, weapon: dict, hand: Vector, pal: Palette, group: str = "weapon") -> None:
    """
    Puts a weapon or a tool in a hand. `direction` is where the blade or head
    points. The parts are named `<group>.<part>`, so that a figure can hold
    several things and show one at a time.
    """
    d = Vector(weapon["direction"]).normalized()
    wide = tuple(weapon.get("flat_axis", (1.0, 0.0, 0.0)))
    turn = frame(d, wide)
    across, thin = turn.col[0].xyz, turn.col[1].xyz
    length = weapon["length"]
    kind = weapon["type"]

    if kind == "sword":
        width = weapon.get("width", 0.2)
        b.limb(f"{group}.grip", hand - d * 0.15, hand + d * 0.15, 0.05, 0.05, pal["leather"], 6)
        b.ellipsoid(f"{group}.pommel", hand - d * 0.21, (0.085,) * 3, pal["brass"], detail=1)
        # A broad cross-guard whose ends turn towards the blade.
        guard = hand + d * 0.19
        b.box(f"{group}.guard", guard, (width * 2.6, 0.1, 0.08), pal["brass"], turn)
        for sign in (1.0, -1.0):
            b.box(
                f"{group}.guard_end_{'a' if sign > 0 else 'b'}",
                guard + across * sign * width * 1.25 + d * 0.05,
                (0.09, 0.1, 0.16),
                pal["brass"],
                turn,
            )
        base = hand + d * 0.23
        shoulder = hand + d * (0.23 + length * 0.82)
        tip = hand + d * (0.23 + length)
        b.limb(f"{group}.blade", base, shoulder, width * 0.5, width * 0.44, pal["blade"], 4, 0.26, wide)
        b.limb(f"{group}.blade_tip", shoulder, tip, width * 0.44, 0.0, pal["blade"], 4, 0.26, wide)
        # A darker groove down the middle of the blade, on both sides.
        for sign in (1.0, -1.0):
            b.box(
                f"{group}.fuller_{'a' if sign > 0 else 'b'}",
                base.lerp(shoulder, 0.42) + thin * sign * width * 0.115,
                (width * 0.22, 0.012, length * 0.6),
                pal["steel_dark"],
                turn,
            )
    elif kind == "axe":
        top = hand + d * length
        b.limb(f"{group}.haft", hand - d * 0.25, top, 0.05, 0.045, pal["wood"], 6)
        head = top - d * 0.2 + across * 0.2
        b.box(f"{group}.axe_head", head, (0.34, 0.07, 0.34), pal["blade"], turn)
        b.box(f"{group}.axe_edge", head + across * 0.2, (0.07, 0.045, 0.5), pal["steel_dark"], turn)
        b.limb(f"{group}.axe_spike", top, top + d * 0.18, 0.05, 0.0, pal["steel_dark"], 4)
    elif kind == "glaive":
        # A long haft with a curved, single-edged blade, and a tassel in the team colour under it.
        width = weapon.get("width", 0.2)
        top = hand + d * length
        butt = hand - d * (length * 0.45)
        b.limb(f"{group}.haft", butt, top, 0.04, 0.038, pal["wood"], 6)
        b.limb(f"{group}.butt", butt - d * 0.08, butt, 0.0, 0.055, pal["brass"], 6)
        b.ellipsoid(f"{group}.collar", top, (0.07,) * 3, pal["brass"], detail=1)
        reach = weapon.get("blade", 0.7)
        belly = top + d * (reach * 0.6) + across * (width * 0.25)
        tip = top + d * reach - across * (width * 0.15)
        b.limb(f"{group}.blade", top + d * 0.03, belly, width * 0.42, width * 0.55, pal["blade"], 4, 0.2, wide)
        b.limb(f"{group}.blade_tip", belly, tip, width * 0.55, 0.0, pal["blade"], 4, 0.2, wide)
        b.limb(f"{group}.tassel", top - d * 0.04, top - d * 0.3 + across * 0.05, 0.06, 0.02, pal["team"], 6)
    elif kind == "hoe":
        # A long haft with a flat iron blade set across its end, turned back towards the hand.
        top = hand + d * length
        b.limb(f"{group}.haft", hand - d * 0.3, top, 0.04, 0.038, pal["wood"], 6)
        blade = top + across * 0.13 - d * 0.02
        b.box(f"{group}.hoe_blade", blade, (0.26, 0.2, 0.035), pal["steel_dark"], turn)
        b.box(f"{group}.hoe_edge", blade + across * 0.13, (0.03, 0.22, 0.045), pal["blade"], turn)
    elif kind == "rod":
        # A fishing rod: a long pole that thins towards its tip, and from the
        # tip a line with a float on it. The line hangs straight down when
        # the rod is held out over the water, pointing forward and a little up.
        top = hand + d * length
        b.limb(f"{group}.rod", hand - d * 0.25, top, 0.04, 0.018, pal["wood"], 6)
        b.limb(f"{group}.rod_grip", hand - d * 0.2, hand + d * 0.12, 0.05, 0.05, pal["leather"], 6)
        drop = (across * 0.8 - d * 0.6).normalized()
        line = weapon.get("line", 1.6)
        b.limb(f"{group}.line", top, top + drop * line, 0.014, 0.014, pal["blade"], 4)
        b.ellipsoid(f"{group}.float", top + drop * line, (0.07, 0.07, 0.09), pal["team"], detail=1)
    elif kind == "hammer":
        # A mallet: a short haft with a block of iron across its end.
        top = hand + d * length
        b.limb(f"{group}.haft", hand - d * 0.2, top, 0.05, 0.045, pal["wood"], 6)
        b.box(f"{group}.hammer_head", top - d * 0.09, (0.40, 0.19, 0.19), pal["steel_dark"], turn)
        for sign in (1.0, -1.0):
            b.box(
                f"{group}.hammer_face_{'a' if sign > 0 else 'b'}",
                top - d * 0.09 + across * sign * 0.2,
                (0.04, 0.22, 0.22),
                pal["steel"],
                turn,
            )
    elif kind == "javelin":
        # A short, heavy throwing spear, held at the middle of its shaft: a
        # pine shaft, a leaf-shaped iron head on a socket, and a binding in
        # the team colour under the head.
        head = weapon.get("head", 0.32)
        width = weapon.get("width", 0.09)
        butt = hand - d * (length * 0.45)
        neck = hand + d * (length * 0.55 - head)
        tip = hand + d * (length * 0.55)
        b.limb(f"{group}.shaft", butt, neck, 0.036, 0.034, pal["wood"], 6)
        b.limb(f"{group}.grip", hand - d * 0.12, hand + d * 0.12, 0.045, 0.045, pal["leather"], 6)
        b.limb(f"{group}.binding", neck - d * 0.16, neck - d * 0.04, 0.05, 0.05, pal["team"], 6)
        b.limb(f"{group}.socket", neck - d * 0.04, neck + d * 0.05, 0.05, 0.04, pal["steel_dark"], 6)
        belly = neck + d * (head * 0.38)
        b.limb(f"{group}.head", neck + d * 0.03, belly, width * 0.45, width, pal["blade"], 4, 0.3, wide)
        b.limb(f"{group}.head_tip", belly, tip, width, 0.0, pal["blade"], 4, 0.3, wide)
    elif kind == "staff":
        # A long pole held a little below its middle, with a brass cap at
        # each end and a binding in the team colour under the upper one.
        butt = hand - d * (length * 0.42)
        top = hand + d * (length * 0.58)
        b.limb(f"{group}.haft", butt, top, 0.045, 0.042, pal["wood"], 6)
        b.limb(f"{group}.grip", hand - d * 0.14, hand + d * 0.14, 0.052, 0.052, pal["leather"], 6)
        b.limb(f"{group}.cap_top", top - d * 0.02, top + d * 0.12, 0.062, 0.05, pal["brass"], 6)
        b.limb(f"{group}.cap_butt", butt - d * 0.12, butt + d * 0.02, 0.05, 0.062, pal["brass"], 6)
        b.limb(f"{group}.binding", top - d * 0.3, top - d * 0.14, 0.055, 0.055, pal["team"], 6)
    elif kind == "sling":
        # A sling: two cords from the hand to a leather cradle with a stone
        # in it. `direction` is the way it hangs, or flies, from the hand.
        end = hand + d * length
        for sign in (1.0, -1.0):
            b.limb(
                f"{group}.cord_{'a' if sign > 0 else 'b'}",
                hand + across * sign * 0.02,
                end + across * sign * 0.07,
                0.016,
                0.016,
                pal["leather"],
                4,
            )
        b.ellipsoid(f"{group}.cradle", end + d * 0.03, (0.11, 0.09, 0.07), pal["leather"], detail=1, rotation=turn)
        b.ellipsoid(f"{group}.stone", end - d * 0.02, (0.085,) * 3, pal["steel"], detail=1)
    else:
        raise ValueError(f"Unknown weapon type {kind!r}")


def build_shield(
    b: Builder,
    shield: dict,
    elbow: Vector,
    hand: Vector,
    clearance: float,
    pal: Palette,
    emblem: dict | None = None,
) -> None:
    """
    Straps a shield to a forearm. `normal` is the way its face points, and
    `clearance` how far from the arm the shield must sit to clear the hand.
    """
    n = Vector(shield["normal"]).normalized()
    radius = shield["radius"]
    centre = elbow.lerp(hand, 0.6) + n * (clearance + 0.08)
    turn = frame(n, (1.0, 0.0, 0.0))
    right, up = turn.col[0].xyz, turn.col[1].xyz
    kind = shield["type"]

    if kind == "round":
        # A wooden disc with an iron rim, a field in the team colour and a boss in the middle.
        b.limb("shield.back", centre - n * 0.06, centre - n * 0.03, radius * 0.92, radius * 0.97, pal["wood"], 16)
        b.limb("shield.rim", centre - n * 0.03, centre + n * 0.05, radius, radius, pal["steel_dark"], 16)
        b.limb("shield.field", centre + n * 0.05, centre + n * 0.075, radius * 0.86, radius * 0.82, pal["team"], 16)
        sigil = emblem if shield.get("emblem") == "race" else None
        if sigil:
            # The race's sigil fills the field, as on a coat of arms.
            reach = radius * 0.6
            build_emblem(
                b,
                "shield.emblem",
                sigil,
                lambda x, y, h: centre + right * x * reach + up * y * reach + n * (0.075 + h),
                pal,
            )
        else:
            b.ellipsoid(
                "shield.boss",
                centre + n * 0.07,
                (radius * 0.3, radius * 0.3, radius * 0.2),
                pal["brass"],
                detail=1,
                rotation=turn,
            )
            if shield.get("spike"):
                b.limb(
                    "shield.spike", centre + n * 0.14, centre + n * 0.36, radius * 0.11, 0.0, pal["brass"], 6
                )
        if shield.get("emblem") == "claws":
            # Three claw marks slashed across the field.
            slant = turn @ Matrix.Rotation(-0.5, 4, "Z")
            along = slant.col[1].xyz
            for i in (-1, 0, 1):
                middle = centre + right * i * radius * 0.3 + up * i * radius * 0.04 + n * 0.082
                for end in (1.0, -1.0):
                    b.box(
                        f"shield.claw_{i + 1}_{'a' if end > 0 else 'b'}",
                        middle + along * end * radius * 0.5,
                        (radius * 0.1, radius * (0.34 - abs(i) * 0.06), 0.018),
                        pal["claw"],
                        slant,
                    )
        # Rivets around the rim.
        count = 8
        for i in range(count):
            angle = 2 * math.pi * i / count
            offset = (right * math.cos(angle) + up * math.sin(angle)) * radius * 0.93
            b.ellipsoid(f"shield.rivet_{i}", centre + offset + n * 0.055, (0.04,) * 3, pal["brass"], detail=1)
    else:
        raise ValueError(f"Unknown shield type {kind!r}")
