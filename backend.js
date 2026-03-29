/**
 * Contract Summarizer - Backend Logic
 * Author: AI Assistant
 * Date: 2026-03-29
 * Description: Handles all client-side functionality for the Contract Summarizer application
 */

// Settings Menu Toggle
function toggleSettings() {
    const menu = document.getElementById('settingsMenu');
    menu.classList.toggle('show');
}

// Theme Management
let isDarkTheme = false;

function setTheme(theme) {
    if (theme === 'dark') {
        isDarkTheme = true;
        document.body.style.background = 'linear-gradient(135deg, #1a0326 0%, #2d0a4e 25%, #4a1a6f 50%, #2a0845 75%, #3d0b52 100%)';
    } else {
        isDarkTheme = false;
        document.body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 25%, #fecfef 50%, #a18cd1 75%, #fbc2eb 100%)';
    }
}

function toggleTheme() {
    const toggle = document.getElementById('themeToggle');
    const label = document.getElementById('themeLabel');
    
    if (toggle.checked) {
        setTheme('dark');
        label.textContent = 'Dark';
    } else {
        setTheme('light');
        label.textContent = 'Light';
    }
}

// Profile Management
function openProfile() {
    // TODO: Implement profile modal or navigation
    alert('Profile opened!');
}

// Global variables
let summaries = []; // Store created summaries
let uploadedResources = []; // Store uploaded resources

// Modal Management
function openSummaryModal() {
    document.getElementById('summaryModal').classList.remove('hidden');
    document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeSummaryModal() {
    document.getElementById('summaryModal').classList.add('hidden');
    document.getElementById('modalOverlay').classList.add('hidden');
}

function openResourcesPanel() {
    document.getElementById('resourcesPanel').classList.remove('hidden');
    document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeResourcesPanel() {
    document.getElementById('resourcesPanel').classList.add('hidden');
    document.getElementById('modalOverlay').classList.add('hidden');
}

function openRecentWorkModal() {
    document.getElementById('recentWorkModal').classList.remove('hidden');
    document.getElementById('modalOverlay').classList.remove('hidden');
    displayRecentWorkFull();
}

function closeRecentWorkModal() {
    document.getElementById('recentWorkModal').classList.add('hidden');
    document.getElementById('modalOverlay').classList.add('hidden');
}

function closeAllModals() {
    document.getElementById('summaryModal').classList.add('hidden');
    document.getElementById('resourcesPanel').classList.add('hidden');
    document.getElementById('recentWorkModal').classList.add('hidden');
    document.getElementById('modalOverlay').classList.add('hidden');
}

// Summary Creation
function searchSummary() {
    const text = document.getElementById('summaryInput').value.trim();
    if (!text) {
        alert('Please enter some text');
        return;
    }
    const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(text)}`;
    window.open(googleUrl, '_blank');
}

function saveSummaryModal() {
    const text = document.getElementById('summaryInput').value.trim();
    if (!text) {
        alert('Please enter some text');
        return;
    }
    
    const topic = prompt('Enter a topic name for this summary:');
    if (!topic) return;
    
    const summary = {
        topic: topic,
        content: text.substring(0, 100) + '...',
        fullContent: text,
        date: new Date().toLocaleDateString()
    };
    
    summaries.unshift(summary);
    updateRecentSummaries();
    closeSummaryModal();
    document.getElementById('summaryInput').value = '';
    alert('Summary saved successfully!');
}

// Resources Management
function uploadFiles() {
    const fileInput = document.getElementById('fileUpload');
    const files = fileInput.files;
    
    if (files.length === 0) {
        alert('Please select files to upload');
        return;
    }
    
    for (let file of files) {
        uploadedResources.push({
            name: file.name,
            size: (file.size / 1024).toFixed(2) + ' KB',
            type: file.type
        });
    }
    
    displayResourcesList();
    fileInput.value = '';
    alert('Resources uploaded successfully!');
}

function addLink() {
    const link = document.getElementById('linkInput').value.trim();
    
    if (!link) {
        alert('Please enter a valid link');
        return;
    }
    
    uploadedResources.push({
        name: link,
        size: 'Link',
        type: 'url'
    });
    
    displayResourcesList();
    document.getElementById('linkInput').value = '';
    alert('Link added successfully!');
}

function displayResourcesList() {
    const list = document.getElementById('resourcesList');
    list.innerHTML = '';
    
    uploadedResources.forEach((resource, index) => {
        const item = document.createElement('div');
        item.className = 'resource-item';
        item.innerHTML = `
            <div class="resource-info">
                <span class="resource-name">${resource.name}</span>
                <span class="resource-size">${resource.size}</span>
            </div>
            <button class="resource-delete" onclick="deleteResource(${index})">✕</button>
        `;
        list.appendChild(item);
    });
}

function deleteResource(index) {
    uploadedResources.splice(index, 1);
    displayResourcesList();
}

// Open ChatGPT
function openChatGPT() {
    window.open('https://chatgpt.com/', '_blank');
}

// Display Recent Work (Full View)
function displayRecentWorkFull() {
    const container = document.getElementById('recentWorkList');
    container.innerHTML = '';
    
    if (summaries.length === 0) {
        container.innerHTML = '<p>No summaries created yet.</p>';
        return;
    }
    
    summaries.forEach((summary, index) => {
        const card = document.createElement('div');
        card.className = 'recent-work-item';
        card.innerHTML = `
            <h4>${summary.topic}</h4>
            <p class="preview">${summary.content}</p>
            <button class="view-btn" onclick="viewFullSummary(${index})">View Full</button>
        `;
        container.appendChild(card);
    });
}

function viewFullSummary(index) {
    const summary = summaries[index];
    alert(`${summary.topic}\n\n${summary.fullContent}`);
}

// Download Summary as TXT
function downloadSummary() {
    if (summaries.length === 0) {
        alert('No summaries to save. Create a summary first!');
        return;
    }
    
    // Combine all summaries
    let content = 'Contract Summarizer - Saved Summaries\n';
    content += '=====================================\n\n';
    
    summaries.forEach(summary => {
        content += `Title: ${summary.topic}\n`;
        content += `Date: ${summary.date}\n`;
        content += `Content:\n${summary.fullContent}\n\n`;
        content += '=====================================\n\n';
    });
    
    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'summaries_' + new Date().getTime() + '.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
}

// Update Recent Summaries Display
function updateRecentSummaries() {
    const container = document.getElementById('recentSummaries');
    const list = document.getElementById('summariesList');
    
    if (summaries.length === 0) {
        container.style.display = 'none';
        return;
    }
    
    container.style.display = 'block';
    list.innerHTML = '';
    
    // Show only the most recent 3 summaries
    const recentSummaries = summaries.slice(0, 3);
    
    recentSummaries.forEach(summary => {
        const summaryCard = document.createElement('div');
        summaryCard.className = 'summary-card';
        const displayContent = summary.content && summary.content.length < 100 ? summary.content : 
                              (summary.fullContent ? summary.fullContent.substring(0, 100) + '...' : 'No content');
        summaryCard.innerHTML = `
            <h4>${summary.topic}</h4>
            <p>${displayContent}</p>
            <small>Created: ${summary.date}</small>
        `;
        list.appendChild(summaryCard);
    });
}

// Footer Toggle Functions
const footer = document.querySelector('footer');

function toggleFooter() {
    footer.style.display = 'flex';
    
    // Clear any existing timeout when manually shown
    if (footerTimeout) {
        clearTimeout(footerTimeout);
    }
}

function hideFooter() {
    footer.style.display = 'none';
    
    // Clear any existing timeout
    if (footerTimeout) {
        clearTimeout(footerTimeout);
    }
}

// Footer Scroll Behavior
let lastScrollTop = 0;

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        // Scrolling down - show footer
        footer.style.display = 'flex';
        
        // Clear existing timeout
        if (footerTimeout) {
            clearTimeout(footerTimeout);
        }
        
        // Hide footer after 1 second
        footerTimeout = setTimeout(() => {
            footer.style.display = 'none';
        }, 1000);
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Contract Summarizer initialized');
    
    // Initially hide footer
    footer.style.display = 'none';
    
    // TODO: Add any initialization logic here
});