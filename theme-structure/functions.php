<?php
/**
 * Theme Name: JPA Boutique Premium
 * Description: Thème enfant premium pour WooCommerce, orienté luxe et minimalisme.
 * Text Domain: jpa-boutique
 */

// 1. Enqueue Styles
function jpa_enqueue_styles() {
    wp_enqueue_style( 'parent-style', get_template_directory_uri() . '/style.css' );
    wp_enqueue_style( 'jpa-custom-style', get_stylesheet_directory_uri() . '/assets/css/style.css', array('parent-style') );
}
add_action( 'wp_enqueue_scripts', 'jpa_enqueue_styles' );

// 2. Remove WooCommerce Default Styles (Optional, for full control)
// add_filter( 'woocommerce_enqueue_styles', '__return_false' );

// 3. Custom Product Post Type tweaks (e.g., removing labels)
remove_action( 'woocommerce_before_shop_loop', 'woocommerce_result_count', 20 );
remove_action( 'woocommerce_before_shop_loop', 'woocommerce_catalog_ordering', 30 );

// 4. Age Verification Hook (Example logic)
function jpa_age_gate_check() {
    if ( ! is_user_logged_in() && ! isset($_COOKIE['jpa_age_verified']) ) {
        // Logic to show modal would go here, often handled by JS/Plugins but can be enforced here.
    }
}
add_action( 'template_redirect', 'jpa_age_gate_check' );
?>
