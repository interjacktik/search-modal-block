import MicroModal from 'micromodal';

document.addEventListener( 'DOMContentLoaded', () => {
	MicroModal.init( {
		openTrigger: 'data-micromodal-trigger',
		closeTrigger: 'data-micromodal-close',
		disableScroll: true,
		awaitOpenAnimation: true,
		awaitCloseAnimation: true,
		openClass: 'is-open',
	} );

	const modal = document.querySelector('.wp-block-ph-search-modal__fade');
    if (modal) {
        document.body.appendChild(modal); // Moves modal to body
    }
} );
