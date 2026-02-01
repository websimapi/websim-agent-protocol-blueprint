import { PROTOCOL_DATA, generatePlainText } from './data.js';

const container = document.getElementById('content-container');
const copyBtn = document.getElementById('copy-btn');
const toast = document.getElementById('toast');

// Render the UI
function render() {
    container.innerHTML = '';
    
    Object.keys(PROTOCOL_DATA).forEach((key, index) => {
        const section = PROTOCOL_DATA[key];
        const card = document.createElement('div');
        card.className = 'section-card';
        // Add staggered animation delay
        card.style.animation = `fadeIn 0.5s ease-out ${index * 0.1}s backwards`;
        
        // Start with the first section expanded, others collapsed
        if (index === 0) card.classList.add('active');

        const header = document.createElement('div');
        header.className = 'card-header';
        header.innerHTML = `
            <span class="card-title">${section.title}</span>
            <span class="toggle-icon">▼</span>
        `;
        
        const content = document.createElement('div');
        content.className = 'card-content';
        
        const list = document.createElement('ul');
        list.className = 'protocol-list';
        
        section.items.forEach(item => {
            const li = document.createElement('li');
            // rudimentary parsing for 'code' style emphasis in text
            li.innerHTML = item.replace(/`([^`]+)`/g, '<code>$1</code>');
            list.appendChild(li);
        });
        
        content.appendChild(list);
        card.appendChild(header);
        card.appendChild(content);
        
        container.appendChild(card);
        
        // Event Listener for accordion
        header.addEventListener('click', () => {
            card.classList.toggle('active');
        });
    });
}

// Copy functionality
copyBtn.addEventListener('click', async () => {
    const text = generatePlainText();
    
    try {
        await navigator.clipboard.writeText(text);
        showToast();
    } catch (err) {
        // Fallback for older browsers or iframe constraints
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast();
        } catch (e) {
            console.error('Failed to copy', e);
            alert("Clipboard access denied. Please select text manually.");
        }
        document.body.removeChild(textArea);
    }
});

function showToast() {
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 2000);
}

// Init
render();

// Add global fade in style dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);