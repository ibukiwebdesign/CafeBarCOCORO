var navPos = jQuery( '#mainnav' ).offset().top; // グローバルメニューの位置
var navHeight = jQuery( '#mainnav' ).outerHeight(); // グローバルメニューの高さ
jQuery( window ).on( 'scroll', function() {
	if ( jQuery( this ).scrollTop() > navPos ) {
		jQuery( 'body' ).css( 'padding-top', navHeight );
		jQuery( '#mainnav' ).addClass( 'm_fixed' );
	} else {
		jQuery( 'body' ).css( 'padding-top', 0 );
		jQuery( '#mainnav' ).removeClass( 'm_fixed' );
	}
});

