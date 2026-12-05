from PIL import Image, ImageDraw, ImageFont

# Membuat gambar resolusi tinggi agar hasilnya tajam
scale = 8
size = 32 * scale

image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
draw = ImageDraw.Draw(image)

# Latar biru dengan sudut membulat
draw.rounded_rectangle(
    (0, 0, size - 1, size - 1),
    radius=7 * scale,
    fill="#0878d1"
)

# Tulisan 104
font = ImageFont.truetype(
    "C:/Windows/Fonts/arialbd.ttf",
    14 * scale
)

draw.text(
    (16 * scale, 22 * scale),
    "104",
    font=font,
    fill="white",
    anchor="ms"
)

# Membuat favicon PNG
for dimension in (16, 32):
    resized = image.resize(
        (dimension, dimension),
        Image.Resampling.LANCZOS
    )
    resized.save(f"public/favicon-{dimension}x{dimension}.png")

# Membuat favicon ICO
icon = image.resize((48, 48), Image.Resampling.LANCZOS)
icon.save(
    "public/favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48)]
)

print("Favicon PNG dan ICO berhasil dibuat!")
