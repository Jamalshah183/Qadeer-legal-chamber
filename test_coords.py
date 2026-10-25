
import subprocess

crops = {
    "header_logo": (70, 48, 160, 68),
    "hero_banner": (0, 116, 1920, 480),
    "about_left_tall": (380, 715, 235, 450),
    "about_top_right": (630, 715, 250, 165),
    "about_bottom_right": (630, 895, 250, 165),
    "founder": (960, 1370, 560, 610),
    "team_sialkot_1": (380, 2160, 370, 395),
    "team_sialkot_2": (770, 2160, 370, 395),
    "team_sialkot_3": (1160, 2160, 370, 395),
    "team_lahore": (380, 2690, 420, 350),
    "commitment_team": (980, 3860, 520, 500),
    "different_lawyers": (0, 4610, 770, 650),
    "office_entrance": (400, 5990, 520, 520),
    "why_trust_interior": (960, 6800, 560, 350),
    "serving_cities_office": (400, 7430, 520, 480),
    "overseas_interior": (980, 8100, 540, 330),
    "map_sialkot": (375, 9550, 580, 460),
    "footer_logo": (370, 10300, 200, 100),
}

for name, (x, y, w, h) in crops.items():
    subprocess.run(["convert", "public/assets/aistudio/image_e2ad87f5.png", "-crop", f"{w}x{h}+{x}+{y}", f"public/images/{name}.png"])
print("Sample crops complete")
