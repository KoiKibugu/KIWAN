// Tailwind Configuration
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'chic-gold': '#FFBF00',
                'chic-black': '#2E0854',
                'chic-cream': '#F3E5F5',
                'chic-lilac': '#E1BEE7',
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Lato', 'sans-serif'],
            }
        }
    }
}

// Global functions called by HTML attributes
function setColor(color) {
    const colorOverlay = document.getElementById('colorOverlay');
    if (colorOverlay) {
        colorOverlay.style.backgroundColor = color;
    }
}

const measurementMap = {
    'dress': ['Bust', 'Waist', 'Hips', 'Shoulder to Waist', 'Full Length', 'Shoulder Width'],
    'trousers': ['Waist', 'Hips', 'Thigh', 'Inseam', 'Outseam'],
    'skirt': ['Waist', 'Hips', 'Length'],
    'blouse': ['Bust', 'Waist', 'Shoulder Width', 'Sleeve Length', 'Length'],
    'suit': ['Chest', 'Waist', 'Hips', 'Shoulder Width', 'Sleeve Length', 'Trouser Length'],
    'other': []
};

function updateMeasurements() {
    const garmentTypeSelect = document.getElementById('garmentType');
    const container = document.getElementById('dynamicMeasurements');
    
    if (!garmentTypeSelect || !container) return;

    const type = garmentTypeSelect.value;
    container.innerHTML = ''; // Clear existing fields

    if (type === 'other') {
        container.innerHTML = '<div class="col-span-1 md:col-span-2"><label class="block text-sm font-bold mb-1">Describe Measurements</label><textarea name="measurements_other" class="w-full border border-chic-lilac p-2 rounded bg-white/80" rows="3"></textarea></div>';
        return;
    }

    const fields = measurementMap[type] || [];
    fields.forEach(label => {
        const div = document.createElement('div');
        div.innerHTML = `
            <label class="block text-sm font-bold mb-1">${label}</label>
            <input type="text" name="measurement_${label.toLowerCase().replace(/[^a-z0-9]/g, '_')}" 
                   class="w-full border border-chic-lilac p-2 rounded focus:outline-none focus:border-chic-gold bg-white/80" 
                   placeholder="Enter value">
        `;
        container.appendChild(div);
    });
}

// Event Listeners for DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    const skinUpload = document.getElementById('skinUpload');
    const previewImage = document.getElementById('previewImage');
    const placeholderText = document.getElementById('placeholderText');

    if (skinUpload) {
        skinUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    if (previewImage) {
                        previewImage.src = e.target.result;
                        previewImage.classList.remove('hidden');
                    }
                    if (placeholderText) {
                        placeholderText.classList.add('hidden');
                    }
                }
                reader.readAsDataURL(file);
            }
        });
    }

    // Scroll Animation Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});