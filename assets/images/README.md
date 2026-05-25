📸 CARPETA DE IMÁGENES - HYPIXEL

Esta carpeta está diseñada para guardar imágenes reales de componentes y productos.

📁 ESTRUCTURA:

1. /assets/images/componentes/
   - Tarjetas gráficas (GPU): rtx_4090.jpg, rtx_4080.jpg, etc.
   - Procesadores (CPU): i9_13900k.jpg, ryzen_9.jpg, etc.
   - Memorias RAM: ddr5_64gb.jpg, ddr5_32gb.jpg, etc.
   - Fuentes: psu_1200w.jpg, psu_850w.jpg, etc.
   - Almacenamiento: nvme_4tb.jpg, ssd_2tb.jpg, etc.

2. /assets/images/accesorios/
   - Teclados: teclado_mecanico.jpg, teclado_rgb.jpg, etc.
   - Ratones: raton_gamer.jpg, raton_wireless.jpg, etc.
   - Auriculares: headset_7.1.jpg, auriculares_wireless.jpg, etc.
   - Monitores: monitor_240hz.jpg, monitor_4k.jpg, etc.

3. /assets/images/torneos/
   - Logo de juegos: valorant.jpg, cs2.jpg, lol.jpg, etc.
   - Screenshots de torneos
   - Imágenes de equipos

4. /assets/images/galeria/
   - Screenshots de la tienda
   - Banners promocionales
   - Imágenes varias

🎨 CÓMO USAR LAS IMÁGENES EN EL CÓDIGO:

En el HTML, reemplaza:
  <div class="product-image">RTX 4090</div>

Por:
  <img src="assets/images/componentes/rtx_4090.jpg" alt="RTX 4090" class="product-image">

📌 FORMATO RECOMENDADO:
- Formato: JPG o PNG
- Tamaño: 400x300px mínimo
- Peso: <200KB por imagen
- Nombres: sin espacios, usar guiones bajo (rtx_4090.jpg)

✅ EJEMPLO COMPLETO:

<div class="product-card">
    <img src="assets/images/componentes/rtx_4090.jpg" alt="RTX 4090" class="product-image">
    <h4>NVIDIA RTX 4090</h4>
    <p>24GB GDDR6X</p>
    <span class="price">$2,499.99</span>
</div>

📚 Para actualizar el proyecto con imágenes:
1. Descarga imágenes de productos reales
2. Colócalas en las carpetas correspondientes
3. Actualiza el HTML con los src correctos
4. ¡Listo! El proyecto verá mucho más realista

Creado para: HYPIXEL - Proyecto Escolar 2026
Desarrollador: Miguel Angel Poc Pop
