import JSZip from "jszip";
import { saveAs } from "file-saver";

export const downloadTheme = async () => {
  const zip = new JSZip();

  // 1. Create style.css with WordPress Theme Header
  const styleCss = `/*
Theme Name: The Buzz Builders
Theme URI: https://thebuzzbuilders.com
Author: Replit Design Agent
Author URI: https://replit.com
Description: A comic-book style SEO agency theme.
Version: 1.0
License: MIT
*/

:root {
  /* Bee Yellow */
  --primary: #FFD700;
  /* Comic Blue */
  --secondary: #0099CC;
  /* Comic Red */
  --accent: #FF3333;
  /* Black & White */
  --black: #000000;
  --white: #FFFFFF;
}

body {
  font-family: 'Roboto', sans-serif;
  background-color: #FFFDF5;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Bangers', cursive;
  text-transform: uppercase;
}
`;

  zip.file("style.css", styleCss);

  // 2. Create a basic index.php template structure
  const indexPhp = `<?php get_header(); ?>

<main id="primary" class="site-main">
  <!-- Hero Section -->
  <section class="hero">
    <div class="container">
       <h1><?php bloginfo( 'name' ); ?></h1>
       <p><?php bloginfo( 'description' ); ?></p>
    </div>
  </section>

  <!-- Loop -->
  <?php
  if ( have_posts() ) :
    while ( have_posts() ) :
      the_post();
      get_template_part( 'template-parts/content', get_post_type() );
    endwhile;
  endif;
  ?>
</main>

<?php get_footer(); ?>`;

  zip.file("index.php", indexPhp);
  zip.file("header.php", `<!doctype html><html <?php language_attributes(); ?>><head><meta charset="<?php bloginfo( 'charset' ); ?>"><?php wp_head(); ?></head><body <?php body_class(); ?>>`);
  zip.file("footer.php", `<?php wp_footer(); ?></body></html>`);
  zip.file("functions.php", `<?php
function buzz_builders_scripts() {
	wp_enqueue_style( 'buzz-builders-style', get_stylesheet_uri(), array(), '1.0.0' );
}
add_action( 'wp_enqueue_scripts', 'buzz_builders_scripts' );
`);

  // 3. Add Instructions
  const readme = `THE BUZZ BUILDERS - WORDPRESS THEME PACK
========================================

This is a design export of your prototype.

HOW TO USE:
1. This folder contains the basic structure of a WordPress theme.
2. The 'style.css' contains your design tokens (colors, fonts).
3. To make this fully functional, a developer needs to:
   - Integrate the React components into the PHP templates
   - Setup the detailed CSS from the prototype
   - Configure the menu and widget areas

Enjoy your design!
`;
  zip.file("README.txt", readme);

  // Generate and download
  const content = await zip.generateAsync({ type: "blob" });
  saveAs(content, "buzz-builders-theme.zip");
};
