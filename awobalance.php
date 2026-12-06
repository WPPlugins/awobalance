<?php
/**
 * Plugin Name:       AwoBalance
 * Description:       Prepare B2B current account balance reconciliations, aging summaries, and official A4 confirmation letters inside WordPress.
 * Version:           2.2.0
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Author:            AwoScan
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       awobalance
 * Domain Path:       /languages
 *
 * @package AwoBalance
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'AWOBALANCE_VERSION', '2.2.0' );
define( 'AWOBALANCE_OPTION_KEY', 'awobalance_workspace_v1' );
define( 'AWOBALANCE_PATH', plugin_dir_path( __FILE__ ) );
define( 'AWOBALANCE_URL', plugin_dir_url( __FILE__ ) );

final class AwoBalance_Plugin {

	public function __construct() {
		add_action( 'admin_menu', array( $this, 'register_admin_menu' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_assets' ) );
		add_action( 'wp_enqueue_scripts', array( $this, 'register_frontend_assets' ) );
		add_action( 'wp_ajax_awobalance_save_data', array( $this, 'ajax_save_data' ) );
		add_shortcode( 'awobalance', array( $this, 'render_shortcode' ) );
		add_shortcode( 'awobalance_verify', array( $this, 'render_shortcode' ) );
	}

	public function register_admin_menu() {
		add_menu_page(
			__( 'AwoBalance Cari & BA/BS', 'awobalance' ),
			__( 'AwoBalance', 'awobalance' ),
			'manage_options',
			'awobalance-studio',
			array( $this, 'render_admin_page' ),
			'dashicons-yes-alt',
			58
		);
	}

	public function register_frontend_assets() {
		wp_register_style(
			'awobalance-style',
			AWOBALANCE_URL . 'assets/awobalance.css',
			array(),
			AWOBALANCE_VERSION
		);
		wp_register_script(
			'awobalance-script',
			AWOBALANCE_URL . 'assets/awobalance.js',
			array(),
			AWOBALANCE_VERSION,
			true
		);
	}

	public function get_localized_config() {
		$saved = get_option( AWOBALANCE_OPTION_KEY, '' );

		$sign_raw  = get_option( 'awobalance_brand_bridge_v1', '' );
		$sign_data = is_string( $sign_raw ) && ! empty( $sign_raw ) ? json_decode( $sign_raw, true ) : ( is_array( $sign_raw ) ? $sign_raw : null );

		$crm_raw       = get_option( 'awobalance_crm_bridge_v1', '' );
		$crm_data      = is_string( $crm_raw ) && ! empty( $crm_raw ) ? json_decode( $crm_raw, true ) : ( is_array( $crm_raw ) ? $crm_raw : null );
		$crm_customers = ( is_array( $crm_data ) && ! empty( $crm_data['customers'] ) ) ? $crm_data['customers'] : array();

		return array(
			'ajaxUrl'      => admin_url( 'admin-ajax.php' ),
			'nonce'        => wp_create_nonce( 'awobalance_nonce' ),
			'savedData'    => $saved,
			'awoSign'      => $sign_data,
			'crmCustomers' => $crm_customers,
			'version'      => AWOBALANCE_VERSION,
		);
	}

	public function enqueue_assets( $hook ) {
		if ( false === strpos( (string) $hook, 'awobalance-studio' ) ) {
			return;
		}
		$this->register_frontend_assets();
		wp_enqueue_style( 'awobalance-style' );
		wp_enqueue_script( 'awobalance-script' );
		wp_localize_script( 'awobalance-script', 'AWOBALANCE_CONFIG', $this->get_localized_config() );
	}

	public function ajax_save_data() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( array( 'message' => 'Yetkisiz erişim.' ), 403 );
		}
		check_ajax_referer( 'awobalance_nonce', 'nonce' );

		$payload = isset( $_POST['payload'] ) ? sanitize_textarea_field( wp_unslash( $_POST['payload'] ) ) : '';
		$decoded = json_decode( $payload, true );
		if ( ! is_array( $decoded ) ) {
			wp_send_json_error( array( 'message' => 'Geçersiz JSON.' ), 400 );
		}
		$decoded = map_deep( $decoded, 'sanitize_textarea_field' );

		update_option( AWOBALANCE_OPTION_KEY, wp_json_encode( $decoded ) );
		wp_send_json_success( array( 'saved' => true ) );
	}

	public function render_admin_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		echo '<div class="wrap">';
		include AWOBALANCE_PATH . 'balance-view.php';
		echo '</div>';
	}

	public function render_shortcode() {
		$this->register_frontend_assets();
		wp_enqueue_style( 'awobalance-style' );
		wp_enqueue_script( 'awobalance-script' );
		wp_localize_script( 'awobalance-script', 'AWOBALANCE_CONFIG', $this->get_localized_config() );

		ob_start();
		include AWOBALANCE_PATH . 'balance-view.php';
		return (string) ob_get_clean();
	}
}

new AwoBalance_Plugin();
