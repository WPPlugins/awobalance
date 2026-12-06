<?php
/**
 * Uninstall handler for AwoBalance.
 */
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'awobalance_workspace_v1' );
delete_option( 'awobalance_brand_bridge_v1' );
delete_option( 'awobalance_crm_bridge_v1' );
