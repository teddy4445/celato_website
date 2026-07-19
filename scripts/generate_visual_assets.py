from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path
import math
import random

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets"
W, H = 1200, 800

INK = (11, 19, 36)
SLATE = (88, 97, 116)
MUTED = (224, 228, 235)
CLOUD = (248, 250, 253)
BLUE = (82, 103, 245)
AQUA = (49, 200, 192)
SUCCESS = (47, 163, 107)
WARNING = (217, 154, 43)
WHITE = (255, 255, 255)


def font(size, bold=False):
    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
    ]
    for candidate in candidates:
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            pass
    return ImageFont.load_default()


TITLE = font(42, True)
SUB = font(23)
LABEL = font(21, True)
SMALL = font(17)


def mix(a, b, t):
    return tuple(int(a[i] * (1 - t) + b[i] * t) for i in range(3))


def rgba(color, alpha):
    return color + (alpha,)


def canvas(seed=1, dark=False):
    rng = random.Random(seed)
    if dark:
        base = Image.new("RGBA", (W, H), INK + (255,))
        for _ in range(3):
            blob(base, (rng.randint(100, 1100), rng.randint(40, 760)), rng.randint(180, 300), rgba(rng.choice([BLUE, AQUA]), 44))
        return base

    base = Image.new("RGBA", (W, H), WHITE + (255,))
    for y in range(H):
        t = y / H
        color = mix(WHITE, CLOUD, t)
        ImageDraw.Draw(base).line([(0, y), (W, y)], fill=color + (255,))
    blob(base, (160, 120), 330, rgba(BLUE, 36))
    blob(base, (1040, 170), 260, rgba(AQUA, 38))
    blob(base, (850, 720), 320, rgba(BLUE, 24))
    return base


def blob(img, center, radius, color):
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x, y = center
    d.ellipse((x - radius, y - radius, x + radius, y + radius), fill=color)
    layer = layer.filter(ImageFilter.GaussianBlur(radius // 2))
    img.alpha_composite(layer)


def shadowed_round(d, xy, radius=28, fill=WHITE, outline=MUTED, shadow=True, width=2):
    x1, y1, x2, y2 = xy
    if shadow:
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        sd = ImageDraw.Draw(layer)
        sd.rounded_rectangle((x1 + 10, y1 + 14, x2 + 10, y2 + 14), radius=radius, fill=(11, 19, 36, 28))
        layer = layer.filter(ImageFilter.GaussianBlur(16))
        d._image.alpha_composite(layer)
    d.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def centered_text(d, xy, text, fnt, fill=INK):
    bbox = d.textbbox((0, 0), text, font=fnt)
    x = (xy[0] + xy[2] - (bbox[2] - bbox[0])) / 2
    y = (xy[1] + xy[3] - (bbox[3] - bbox[1])) / 2 - 2
    d.text((x, y), text, font=fnt, fill=fill)


def draw_header(d, title, subtitle=None, dark=False):
    color = WHITE if dark else INK
    subcolor = (210, 219, 238) if dark else SLATE
    d.text((74, 62), title, font=TITLE, fill=color)
    if subtitle:
        d.text((76, 116), subtitle, font=SUB, fill=subcolor)


def line(d, points, color=BLUE, width=5):
    d.line(points, fill=color, width=width, joint="curve")
    for x, y in points:
        d.ellipse((x - 8, y - 8, x + 8, y + 8), fill=WHITE, outline=color, width=4)


def draw_step_process(filename, title, subtitle, steps, seed, bridge=False):
    img = canvas(seed)
    d = ImageDraw.Draw(img)
    draw_header(d, title, subtitle)
    y = 430
    xs = [155, 380, 610, 835, 1045][: len(steps)]
    if bridge:
        d.arc((130, 250, 1070, 650), 192, 348, fill=rgba(BLUE, 210), width=8)
        d.arc((170, 292, 1030, 692), 192, 348, fill=rgba(AQUA, 180), width=4)
    else:
        line(d, [(xs[0], y), *[(x, y) for x in xs[1:]]], AQUA, 5)
    for i, (x, label) in enumerate(zip(xs, steps)):
        shadowed_round(d, (x - 86, y - 76, x + 86, y + 76), 28, WHITE, mix(BLUE, MUTED, 0.65))
        d.ellipse((x - 35, y - 35, x + 35, y + 35), fill=rgba([BLUE, AQUA, SUCCESS, WARNING, INK][i % 5], 245))
        centered_text(d, (x - 35, y - 35, x + 35, y + 35), str(i + 1), LABEL, WHITE)
        centered_text(d, (x - 92, y + 72, x + 92, y + 122), label, SMALL, INK)
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_marketing_orbit(filename, title, subtitle, seed, accent=BLUE, secondary=AQUA):
    img = canvas(seed)
    d = ImageDraw.Draw(img)
    draw_header(d, title, subtitle)
    shadowed_round(d, (385, 245, 815, 555), 58, fill=(255, 255, 255, 238), outline=mix(accent, MUTED, 0.58), width=3)
    d.rounded_rectangle((450, 315, 750, 485), radius=44, fill=INK)
    d.text((520, 372), "Celato", font=font(44, True), fill=WHITE)
    d.text((518, 426), "Bridge", font=font(25), fill=(210, 219, 238))
    for angle, label, color in [
        (-132, "Question", accent),
        (-45, "Review", secondary),
        (42, "Local run", SUCCESS),
        (135, "Evidence", WARNING),
    ]:
        r = 300
        x = 600 + int(math.cos(math.radians(angle)) * r)
        y = 410 + int(math.sin(math.radians(angle)) * 205)
        d.line((600, 410, x, y), fill=rgba(color, 170), width=4)
        shadowed_round(d, (x - 98, y - 42, x + 98, y + 42), 28, fill=WHITE, outline=mix(color, MUTED, 0.55))
        centered_text(d, (x - 90, y - 28, x + 90, y + 28), label, SMALL, INK)
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_platform_hero(filename):
    img = canvas(121)
    d = ImageDraw.Draw(img)
    shadowed_round(d, (325, 220, 875, 580), 70, fill=(255, 255, 255, 235), outline=mix(BLUE, MUTED, 0.55), width=3)
    d.rounded_rectangle((450, 325, 750, 475), radius=54, fill=INK)
    for box, color in [((165, 260, 365, 345), BLUE), ((835, 245, 1035, 330), AQUA), ((835, 505, 1035, 590), SUCCESS), ((165, 500, 365, 585), WARNING)]:
        shadowed_round(d, box, 32, fill=WHITE, outline=mix(color, MUTED, 0.55), width=3)
    for p1, p2, color in [((365, 303), (450, 370), BLUE), ((835, 287), (750, 370), AQUA), ((835, 547), (750, 430), SUCCESS), ((365, 542), (450, 430), WARNING)]:
        d.line((p1[0], p1[1], p2[0], p2[1]), fill=rgba(color, 185), width=6)
    for r, color in [(260, BLUE), (330, AQUA)]:
        d.arc((600 - r, 400 - r // 2, 600 + r, 400 + r // 2), 195, 345, fill=rgba(color, 95), width=5)
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_life_hero(filename):
    img = canvas(131)
    d = ImageDraw.Draw(img)
    shadowed_round(d, (150, 455, 1050, 590), 44, fill=(255, 255, 255, 232), outline=mix(AQUA, MUTED, 0.55), width=3)
    points = [(210, 520), (360, 480), (515, 505), (670, 390), (825, 420), (985, 310)]
    d.line(points, fill=rgba(BLUE, 210), width=8, joint="curve")
    for i, (x, y) in enumerate(points):
        color = [AQUA, BLUE, SUCCESS, WARNING, BLUE, AQUA][i]
        d.ellipse((x - 22, y - 22, x + 22, y + 22), fill=WHITE, outline=color, width=6)
    for x, y, color in [(265, 245, BLUE), (565, 220, AQUA), (875, 245, SUCCESS)]:
        shadowed_round(d, (x - 95, y - 58, x + 95, y + 58), 32, fill=WHITE, outline=mix(color, MUTED, 0.55), width=3)
        d.rounded_rectangle((x - 34, y - 28, x + 34, y + 28), radius=18, fill=rgba(color, 225))
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_hospitals_hero(filename):
    img = canvas(141)
    d = ImageDraw.Draw(img)
    shadowed_round(d, (255, 185, 945, 620), 62, fill=(255, 255, 255, 235), outline=mix(SUCCESS, MUTED, 0.55), width=3)
    d.rounded_rectangle((372, 295, 828, 525), radius=54, fill=(246, 253, 250), outline=rgba(SUCCESS, 190), width=4)
    shield = [(600, 250), (755, 315), (730, 475), (600, 570), (470, 475), (445, 315)]
    d.polygon(shield, fill=rgba(INK, 238))
    d.line((540, 410, 585, 455, 675, 355), fill=AQUA, width=16)
    for box, color in [((125, 315, 300, 405), BLUE), ((900, 315, 1075, 405), AQUA), ((515, 650, 685, 718), SUCCESS)]:
        shadowed_round(d, box, 32, fill=WHITE, outline=mix(color, MUTED, 0.55), width=3)
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_how_hero(filename):
    img = canvas(151)
    d = ImageDraw.Draw(img)
    path = [(185, 555), (390, 440), (600, 470), (805, 335), (1015, 275)]
    d.line(path, fill=rgba(BLUE, 205), width=9, joint="curve")
    d.line([(p[0], p[1] + 38) for p in path], fill=rgba(AQUA, 150), width=5, joint="curve")
    for i, (x, y) in enumerate(path):
        color = [BLUE, AQUA, SUCCESS, WARNING, INK][i]
        shadowed_round(d, (x - 78, y - 62, x + 78, y + 62), 36, fill=WHITE, outline=mix(color, MUTED, 0.55), width=3)
        d.ellipse((x - 24, y - 24, x + 24, y + 24), fill=rgba(color, 235))
    shadowed_round(d, (435, 165, 765, 275), 40, fill=INK, outline=INK)
    d.arc((370, 95, 830, 345), 20, 160, fill=rgba(AQUA, 140), width=6)
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_layer_stack(filename, title, subtitle, layers, seed):
    img = canvas(seed)
    d = ImageDraw.Draw(img)
    draw_header(d, title, subtitle)
    colors = [BLUE, AQUA, SUCCESS, WARNING, INK]
    x1, x2 = 230, 970
    for i, label in enumerate(layers):
        y = 245 + i * 88
        offset = i * 16
        shadowed_round(d, (x1 + offset, y, x2 - offset, y + 64), 24, fill=WHITE, outline=mix(colors[i % len(colors)], MUTED, 0.55))
        d.rounded_rectangle((x1 + offset + 24, y + 18, x1 + offset + 76, y + 46), radius=14, fill=rgba(colors[i % len(colors)], 235))
        d.text((x1 + offset + 96, y + 17), label, font=LABEL, fill=INK)
    d.line((600, 230, 600, 630), fill=rgba(AQUA, 120), width=5)
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_hub_spokes(filename, title, subtitle, labels, seed, accent=BLUE):
    img = canvas(seed)
    d = ImageDraw.Draw(img)
    draw_header(d, title, subtitle)
    cx, cy = 600, 420
    shadowed_round(d, (480, 315, 720, 525), 48, fill=INK, outline=INK)
    centered_text(d, (500, 350, 700, 490), "Governed\nflow", LABEL, WHITE)
    positions = [(240, 250), (930, 250), (225, 590), (930, 590), (600, 635)]
    colors = [accent, AQUA, SUCCESS, WARNING, BLUE]
    for i, label in enumerate(labels[:5]):
        x, y = positions[i]
        d.line((cx, cy, x, y), fill=rgba(colors[i], 150), width=4)
        shadowed_round(d, (x - 118, y - 48, x + 118, y + 48), 28, fill=WHITE, outline=mix(colors[i], MUTED, 0.55))
        centered_text(d, (x - 102, y - 24, x + 102, y + 24), label, SMALL, INK)
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_cards(filename, title, subtitle, labels, seed, accent=BLUE):
    img = canvas(seed)
    d = ImageDraw.Draw(img)
    draw_header(d, title, subtitle)
    cols = 3 if len(labels) > 4 else 2
    card_w, card_h = (270, 150) if cols == 3 else (360, 170)
    start_x = (W - cols * card_w - (cols - 1) * 34) // 2
    start_y = 250
    colors = [accent, AQUA, SUCCESS, WARNING, INK, BLUE]
    for i, label in enumerate(labels):
        row, col = divmod(i, cols)
        x = start_x + col * (card_w + 34)
        y = start_y + row * (card_h + 34)
        shadowed_round(d, (x, y, x + card_w, y + card_h), 24, WHITE, mix(colors[i % len(colors)], MUTED, 0.6))
        d.rounded_rectangle((x + 26, y + 28, x + 92, y + 94), radius=22, fill=rgba(colors[i % len(colors)], 235))
        centered_text(d, (x + 112, y + 42, x + card_w - 24, y + card_h - 32), label, SMALL, INK)
    img.convert("RGB").save(OUT / filename, quality=94)


def draw_split_environment(filename, title, subtitle, seed, accent=BLUE):
    img = canvas(seed)
    d = ImageDraw.Draw(img)
    draw_header(d, title, subtitle)
    shadowed_round(d, (110, 255, 465, 585), 38, WHITE, mix(accent, MUTED, 0.6))
    shadowed_round(d, (735, 255, 1090, 585), 38, WHITE, mix(AQUA, MUTED, 0.6))
    d.text((198, 300), "Research", font=font(32, True), fill=INK)
    d.text((815, 300), "Custodian", font=font(32, True), fill=INK)
    shadowed_round(d, (500, 330, 700, 510), 42, INK, INK)
    centered_text(d, (520, 365, 680, 475), "Celato\nBridge", LABEL, WHITE)
    line(d, [(465, 420), (500, 420)], accent, 5)
    line(d, [(700, 420), (735, 420)], AQUA, 5)
    for x in [180, 270, 360, 805, 895, 985]:
        d.rounded_rectangle((x, 420, x + 72, 472), radius=18, fill=rgba(BLUE if x < 500 else AQUA, 60), outline=rgba(BLUE if x < 500 else AQUA, 170), width=2)
    img.convert("RGB").save(OUT / filename, quality=94)


def main():
    OUT.mkdir(exist_ok=True)
    draw_step_process("home-bridge-process.png", "Governed bridge", "A clear path between question, review, local execution, and evidence.", ["Question", "Plan", "Review", "Run", "Evidence"], 11, bridge=True)
    draw_step_process("home-approved-evidence.png", "Question to evidence", "A controlled process with fewer moving parts.", ["Ask", "Approve", "Compute", "Return"], 12)

    draw_platform_hero("platform-hero-marketing.png")
    draw_layer_stack("platform-layers.png", "Four connected layers", "Reusable foundation, planning, governance, execution.", ["Research-ready data", "Query planning", "Governance", "Local execution"], 22)
    draw_cards("platform-foundation.png", "Reusable foundation", "Standardized definitions that can support multiple studies.", ["Definitions", "Concepts", "Variables", "Documents", "Versions"], 23, BLUE)
    draw_hub_spokes("platform-query-planning.png", "Clear before it runs", "The plan is visible, reviewable, and versioned.", ["Question", "Cohort", "Method", "Warnings", "Output"], 24, AQUA)
    draw_split_environment("platform-local-analysis.png", "Runs where data lives", "Approved work reaches local environments without centralizing source data.", 25, SUCCESS)
    draw_cards("platform-shared-approvals.png", "Shared request view", "Responsibilities and restrictions stay visible.", ["Purpose", "Reviewers", "Status", "Restrictions", "History"], 26, WARNING)
    draw_step_process("platform-research-record.png", "Complete research record", "Output stays linked to its question, approvals, and versions.", ["Question", "Cohort", "Approval", "Run", "Record"], 27)
    draw_hub_spokes("platform-integrations.png", "Existing environments", "Designed to connect with approved institutional systems.", ["Data model", "Documents", "Analytics", "Identity", "Warehouse"], 28, BLUE)

    draw_life_hero("life-hero-marketing.png")
    draw_step_process("life-evidence-journey.png", "Evidence journey", "From feasibility through post-market learning.", ["Feasibility", "Develop", "HEOR", "Safety", "Post-market"], 32)
    draw_cards("life-refine-study.png", "Refine the study", "Understand feasibility before the full workflow begins.", ["Cohort", "Endpoint", "Follow-up", "Completeness", "Coverage"], 33, AQUA)
    draw_layer_stack("life-define-review-reuse.png", "Define, review, reuse", "Definitions become reusable research assets.", ["Reviewed", "Saved", "Versioned", "Reused"], 34)
    draw_cards("life-clinical-record.png", "Clinical record signals", "Structured and approved document signals in one research view.", ["Diagnoses", "Labs", "Medications", "Notes", "Reports"], 35, SUCCESS)
    draw_split_environment("life-institution-workflow.png", "One institutional workflow", "Sponsor intent and hospital governance meet in one flow.", 36, BLUE)
    draw_hub_spokes("life-collaboration-value.png", "Value for both sides", "Evidence generation with visible control.", ["Purpose", "Approval", "Reuse", "Traceability", "Control"], 37, WARNING)
    draw_step_process("life-example.png", "Feasibility without movement", "Approved aggregate signals return through a traceable path.", ["Define", "Review", "Signal", "Decide"], 38)

    draw_hospitals_hero("hospitals-hero-marketing.png")
    draw_cards("hospitals-request-load.png", "Request load", "Less repeated work for each new study request.", ["Format", "Mapping", "Extract", "Approval", "Visibility"], 42, WARNING)
    draw_layer_stack("hospitals-standardize.png", "Standardize once", "A research-ready layer that can support future requests.", ["Source systems", "Research layer", "Review policy", "Reusable output"], 43)
    draw_hub_spokes("hospitals-custodian-capabilities.png", "Custodian capabilities", "Data owners remain active participants.", ["Data", "Signals", "Templates", "Trace", "Review"], 44, SUCCESS)
    draw_cards("hospitals-control-center.png", "Control center", "Requests, methods, reviewers, and output restrictions in view.", ["Purpose", "Variables", "Method", "Reviewers", "Restrictions", "Status"], 45, BLUE)
    draw_split_environment("hospitals-local-deployment.png", "Visible boundaries", "Components, outputs, and access remain explicit.", 46, SUCCESS)

    draw_how_hero("how-hero-marketing.png")
    draw_step_process("how-traceable-path.png", "Traceable path", "Each stage has an owner, a decision, and a record.", ["Intent", "Plan", "Review", "Run", "Release"], 52)
    draw_cards("how-define-question.png", "Define the question", "Population, comparator, outcome, and method start clear.", ["Population", "Exposure", "Comparator", "Outcome", "Time"], 53, BLUE)
    draw_hub_spokes("how-query-plan.png", "Build the plan", "Concepts, logic, assumptions, and outputs become reviewable.", ["Concepts", "Logic", "Methods", "Warnings", "Outputs"], 54, AQUA)
    draw_cards("how-review-approve.png", "Review and approve", "Custodians apply policy before execution.", ["Inspect", "Restrict", "Approve", "Reject", "Revise"], 55, WARNING)
    draw_split_environment("how-local-execution.png", "Execute locally", "Only approved output leaves each local environment.", 56, SUCCESS)
    draw_step_process("how-swimlane.png", "Swimlane workflow", "Researcher, Celato, and custodian actions stay aligned.", ["Researcher", "Celato", "Custodian", "Output"], 57)
    draw_step_process("how-study-walkthrough.png", "Study walkthrough", "A versioned record follows the request from start to finish.", ["Define", "Plan", "Approve", "Return"], 58, bridge=True)


if __name__ == "__main__":
    main()
