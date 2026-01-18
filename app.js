// ===== STATE MANAGEMENT =====
let allCommands = {};
let currentVersion = null;
let filteredCommands = {};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    loadCommands();
    setupEventListeners();
});

// ===== LOAD COMMANDS =====
async function loadCommands() {
    try {
        const response = await fetch('commands.json');
        allCommands = await response.json();
        
        // Set initial version to first available
        const versions = Object.keys(allCommands);
        if (versions.length > 0) {
            currentVersion = versions[0];
        }
        
        renderVersions();
        renderCommands();
    } catch (error) {
        console.error('Error loading commands:', error);
        document.getElementById('commandsGrid').innerHTML = `
            <div class="empty-state">
                <h3>Error Loading Commands</h3>
                <p>Could not load commands.json. Please ensure the file exists in the same directory.</p>
            </div>
        `;
    }
}

// ===== RENDER VERSIONS =====
function renderVersions() {
    const versionList = document.getElementById('versionList');
    versionList.innerHTML = '';
    
    Object.keys(allCommands).forEach(version => {
        const btn = document.createElement('button');
        btn.className = `version-btn ${version === currentVersion ? 'active' : ''}`;
        btn.textContent = `v${version}`;
        btn.onclick = () => selectVersion(version);
        btn.setAttribute('aria-pressed', version === currentVersion);
        versionList.appendChild(btn);
    });
}

// ===== SELECT VERSION =====
function selectVersion(version) {
    currentVersion = version;
    renderVersions(); // Update active state
    renderCommands(); // Re-render commands
    document.getElementById('searchInput').value = ''; // Clear search
}

// ===== RENDER COMMANDS =====
function renderCommands() {
    const commandsGrid = document.getElementById('commandsGrid');
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    
    if (!currentVersion || !allCommands[currentVersion]) {
        commandsGrid.innerHTML = `<div class="empty-state"><h3>No commands available</h3></div>`;
        return;
    }
    
    let commands = allCommands[currentVersion];
    
    // Filter by search query
    if (searchQuery) {
        commands = commands.filter(cmd => {
            const searchableText = `${cmd.command} ${cmd.example} ${cmd.description} ${cmd.notes || ''}`.toLowerCase();
            return searchableText.includes(searchQuery);
        });
    }
    
    filteredCommands = commands;
    
    if (commands.length === 0) {
        commandsGrid.innerHTML = `
            <div class="empty-state">
                <h3>No commands found</h3>
                <p>Try adjusting your search query.</p>
            </div>
        `;
        return;
    }
    
    commandsGrid.innerHTML = commands.map(cmd => `
        <div class="command-card">
            <div class="command-title">${escapeHtml(cmd.command)}</div>
            <div class="command-example-wrapper">
                <div class="command-example">${escapeHtml(cmd.example)}</div>
                <button class="btn-copy-cmd" onclick="copyToClipboard('${escapeAttribute(cmd.example)}')" title="Copy command">📋</button>
            </div>
            <div class="command-description">${escapeHtml(cmd.description)}</div>
            ${cmd.notes ? `<div class="command-notes">${escapeHtml(cmd.notes)}</div>` : ''}
        </div>
    `).join('');
}

// ===== SEARCH FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', renderCommands);
});

// ===== COPY TO CLIPBOARD =====
function copyToClipboard(text, showFeedback = true) {
    navigator.clipboard.writeText(text).then(() => {
        if (showFeedback) {
            showCopyNotification();
        }
    }).catch(err => {
        console.error('Failed to copy:', err);
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        if (showFeedback) {
            showCopyNotification();
        }
    });
}

function showCopyNotification() {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 0.75rem 1.5rem;
        border-radius: var(--radius);
        font-weight: 500;
        z-index: 10000;
        animation: slideUp 0.3s ease;
    `;
    notification.textContent = '✓ Copied to clipboard!';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ===== GENERATE /GIVE BOOK COMMAND =====
document.getElementById('generateBookBtn').addEventListener('click', generateBookCommand);

function generateBookCommand() {
    const modal = document.getElementById('bookModal');
    const output = document.getElementById('bookCommandOutput');
    
    try {
        // Build pages from all versions
        let pages = [];
        let currentPage = '';
        const pageCharLimit = 256; // Minecraft book page character limit
        
        Object.keys(allCommands).forEach(version => {
            let versionHeader = `\n━━━━━━━━ v${version} ━━━━━━━━\n\n`;
            
            if ((currentPage + versionHeader).length > pageCharLimit) {
                pages.push(currentPage);
                currentPage = versionHeader;
            } else {
                currentPage += versionHeader;
            }
            
            allCommands[version].forEach(cmd => {
                let commandText = `${cmd.command}\n${cmd.example}\n\n`;
                
                if ((currentPage + commandText).length > pageCharLimit) {
                    pages.push(currentPage);
                    currentPage = commandText;
                } else {
                    currentPage += commandText;
                }
            });
        });
        
        if (currentPage.trim()) {
            pages.push(currentPage);
        }
        
        // Escape quotes and newlines for JSON
        const pagesJSON = pages.map(page => 
            JSON.stringify({
                text: page,
                clickEvent: null,
                bold: false,
                italic: false
            })
        ).join(',');
        
        // Create the /give command with proper NBT syntax
        const bookTitle = 'Minecraft Commands';
        const bookAuthor = 'Command Guide';
        
        const command = `/give @s written_book{display:{Name:'[{text:"${bookTitle}"}]'},title:"${bookTitle}",author:"${bookAuthor}",pages:[${pagesJSON}]} 1`;
        
        output.value = command;
        modal.classList.add('active');
        
    } catch (error) {
        console.error('Error generating book command:', error);
        alert('Error generating book command. Check console for details.');
    }
}

// ===== COPY BOOK COMMAND =====
document.getElementById('copyBookCommandBtn').addEventListener('click', () => {
    const output = document.getElementById('bookCommandOutput');
    copyToClipboard(output.value, true);
});

// ===== MODAL CONTROLS =====
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
document.getElementById('closeModalBtn2').addEventListener('click', closeModal);

function closeModal() {
    document.getElementById('bookModal').classList.remove('active');
}

// Close modal on background click
document.getElementById('bookModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('bookModal')) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ===== COPY ALL COMMANDS (PLAIN TEXT) =====
document.getElementById('copyAllBtn').addEventListener('click', () => {
    let plainText = '';
    
    Object.keys(allCommands).forEach(version => {
        plainText += `\n━━━━━━━━ VERSION ${version} ━━━━━━━━\n\n`;
        
        allCommands[version].forEach(cmd => {
            plainText += `Command: ${cmd.command}\n`;
            plainText += `Example: ${cmd.example}\n`;
            plainText += `Info: ${cmd.description}\n`;
            if (cmd.notes) {
                plainText += `Notes: ${cmd.notes}\n`;
            }
            plainText += '\n';
        });
    });
    
    copyToClipboard(plainText.trim(), true);
});

// ===== UTILITY FUNCTIONS =====
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function escapeAttribute(text) {
    return text.replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

// ===== SETUP EVENT LISTENERS =====
function setupEventListeners() {
    // Search input is handled in render setup above
    // Other listeners are setup inline
}
