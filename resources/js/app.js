import './bootstrap';

import Alpine from 'alpinejs';
import persist from '@alpinejs/persist';

window.Alpine = Alpine;
Alpine.plugin(persist);

// Запускаем Alpine когда DOM готов
document.addEventListener('DOMContentLoaded', function() {
    Alpine.start();
});
