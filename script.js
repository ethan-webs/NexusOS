// NexusOS Landing Page JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    populateIntegrationWall();
    setupSmoothScrolling();
    setupFormHandling();
});

// Initialize the application
function initializeApp() {
    // Add fade-in animation to elements
    const animatedElements = document.querySelectorAll('.hero, .feature-card, .testimonial-card, .integration-item');
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Setup event listeners
function setupEventListeners() {
    // App icon click handlers
    const appIcons = document.querySelectorAll('.app-icon');
    appIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const appName = this.getAttribute('data-app');
            openApp(appName);
        });
    });

    // Integration search
    const searchInput = document.getElementById('integrationSearch');
    if (searchInput) {
        searchInput.addEventListener('input', filterIntegrations);
    }

    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Parallax effect for hero section
    window.addEventListener('scroll', handleParallax);
}

// App simulation data
const appData = {
    slack: {
        title: 'Slack',
        content: `
            <div class="app-content">
                <div class="app-header">
                    <h3><i class="fab fa-slack"></i> Slack</h3>
                    <div class="status-indicator online"></div>
                </div>
                <div class="chat-preview">
                    <div class="message">
                        <div class="message-avatar">JS</div>
                        <div class="message-content">
                            <strong>John Smith</strong>
                            <p>Hey team! The new design mockups are ready for review.</p>
                            <span class="timestamp">2 min ago</span>
                        </div>
                    </div>
                    <div class="message">
                        <div class="message-avatar">AS</div>
                        <div class="message-content">
                            <strong>Alice Johnson</strong>
                            <p>Perfect! I'll take a look and provide feedback by EOD.</p>
                            <span class="timestamp">1 min ago</span>
                        </div>
                    </div>
                </div>
                <div class="typing-indicator">
                    <span>Mike is typing...</span>
                </div>
            </div>
        `
    },
    figma: {
        title: 'Figma',
        content: `
            <div class="app-content">
                <div class="app-header">
                    <h3><i class="fab fa-figma"></i> Figma</h3>
                    <div class="file-status">Auto-saved</div>
                </div>
                <div class="design-preview">
                    <div class="canvas-placeholder">
                        <i class="fas fa-palette"></i>
                        <p>Design Canvas</p>
                        <div class="design-elements">
                            <div class="element"></div>
                            <div class="element"></div>
                            <div class="element"></div>
                        </div>
                    </div>
                </div>
                <div class="design-tools">
                    <button class="tool-btn active">Select</button>
                    <button class="tool-btn">Rectangle</button>
                    <button class="tool-btn">Text</button>
                    <button class="tool-btn">Pen</button>
                </div>
            </div>
        `
    },
    gmail: {
        title: 'Gmail',
        content: `
            <div class="app-content">
                <div class="app-header">
                    <h3><i class="fab fa-google"></i> Gmail</h3>
                    <div class="unread-count">3 new</div>
                </div>
                <div class="email-list">
                    <div class="email-item unread">
                        <div class="email-sender">Sarah Chen</div>
                        <div class="email-subject">Project Update - Q1 Results</div>
                        <div class="email-preview">The quarterly results are in and we've exceeded our targets...</div>
                        <div class="email-time">10:30 AM</div>
                    </div>
                    <div class="email-item">
                        <div class="email-sender">Marketing Team</div>
                        <div class="email-subject">Campaign Performance Report</div>
                        <div class="email-preview">Here's the latest performance data for our social media campaigns...</div>
                        <div class="email-time">9:15 AM</div>
                    </div>
                    <div class="email-item unread">
                        <div class="email-sender">Client Services</div>
                        <div class="email-subject">New Client Onboarding</div>
                        <div class="email-preview">We have 3 new clients ready for onboarding this week...</div>
                        <div class="email-time">8:45 AM</div>
                    </div>
                </div>
            </div>
        `
    },
    notion: {
        title: 'Notion',
        content: `
            <div class="app-content">
                <div class="app-header">
                    <h3><i class="fas fa-file-alt"></i> Notion</h3>
                    <div class="workspace-name">Team Workspace</div>
                </div>
                <div class="notion-content">
                    <div class="page-title">Project Roadmap 2025</div>
                    <div class="page-content">
                        <div class="block">
                            <h4>Q1 Objectives</h4>
                            <ul>
                                <li>✅ Launch new product features</li>
                                <li>🔄 User research and testing</li>
                                <li>⏳ Marketing campaign rollout</li>
                            </ul>
                        </div>
                        <div class="block">
                            <h4>Team Updates</h4>
                            <p>Design team has completed the new UI mockups. Development team is on track for the March release.</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    calendar: {
        title: 'Calendar',
        content: `
            <div class="app-content">
                <div class="app-header">
                    <h3><i class="fas fa-calendar"></i> Calendar</h3>
                    <div class="calendar-date">Today, March 15</div>
                </div>
                <div class="calendar-view">
                    <div class="time-slot">
                        <div class="time">9:00 AM</div>
                        <div class="event">
                            <div class="event-title">Team Standup</div>
                            <div class="event-location">Conference Room A</div>
                        </div>
                    </div>
                    <div class="time-slot">
                        <div class="time">11:00 AM</div>
                        <div class="event">
                            <div class="event-title">Client Presentation</div>
                            <div class="event-location">Zoom Meeting</div>
                        </div>
                    </div>
                    <div class="time-slot">
                        <div class="time">2:00 PM</div>
                        <div class="event">
                            <div class="event-title">Design Review</div>
                            <div class="event-location">Design Studio</div>
                        </div>
                    </div>
                    <div class="time-slot">
                        <div class="time">4:00 PM</div>
                        <div class="event">
                            <div class="event-title">Project Planning</div>
                            <div class="event-location">Boardroom</div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    drive: {
        title: 'Google Drive',
        content: `
            <div class="app-content">
                <div class="app-header">
                    <h3><i class="fab fa-google-drive"></i> Google Drive</h3>
                    <div class="storage-info">2.1 GB used</div>
                </div>
                <div class="drive-content">
                    <div class="file-grid">
                        <div class="file-item">
                            <i class="fas fa-file-pdf"></i>
                            <span>Q1_Report.pdf</span>
                        </div>
                        <div class="file-item">
                            <i class="fas fa-file-image"></i>
                            <span>Design_Mockups.png</span>
                        </div>
                        <div class="file-item">
                            <i class="fas fa-file-alt"></i>
                            <span>Meeting_Notes.docx</span>
                        </div>
                        <div class="file-item">
                            <i class="fas fa-folder"></i>
                            <span>Project_Assets</span>
                        </div>
                        <div class="file-item">
                            <i class="fas fa-file-code"></i>
                            <span>Code_Review.js</span>
                        </div>
                        <div class="file-item">
                            <i class="fas fa-file-video"></i>
                            <span>Demo_Video.mp4</span>
                        </div>
                    </div>
                </div>
            </div>
        `
    }
};

// Open app function
function openApp(appName) {
    const appWindow = document.getElementById('appWindow');
    const windowTitle = document.getElementById('windowTitle');
    const windowContent = document.getElementById('windowContent');
    
    if (appData[appName]) {
        windowTitle.textContent = appData[appName].title;
        windowContent.innerHTML = appData[appName].content;
        appWindow.style.display = 'block';
        
        // Add animation
        appWindow.style.opacity = '0';
        appWindow.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            appWindow.style.opacity = '1';
            appWindow.style.transform = 'scale(1)';
        }, 50);
    }
}

// Close app function
function closeApp() {
    const appWindow = document.getElementById('appWindow');
    appWindow.style.opacity = '0';
    appWindow.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        appWindow.style.display = 'none';
    }, 300);
}

// Integration data
const integrations = [
    { name: 'Slack', icon: 'fab fa-slack' },
    { name: 'Figma', icon: 'fab fa-figma' },
    { name: 'Gmail', icon: 'fab fa-google' },
    { name: 'Notion', icon: 'fas fa-file-alt' },
    { name: 'Google Drive', icon: 'fab fa-google-drive' },
    { name: 'Zoom', icon: 'fas fa-video' },
    { name: 'Trello', icon: 'fab fa-trello' },
    { name: 'Asana', icon: 'fas fa-tasks' },
    { name: 'GitHub', icon: 'fab fa-github' },
    { name: 'Jira', icon: 'fab fa-jira' },
    { name: 'Confluence', icon: 'fas fa-book' },
    { name: 'Dropbox', icon: 'fab fa-dropbox' },
    { name: 'OneDrive', icon: 'fab fa-microsoft' },
    { name: 'Box', icon: 'fas fa-archive' },
    { name: 'Salesforce', icon: 'fab fa-salesforce' },
    { name: 'HubSpot', icon: 'fas fa-chart-line' },
    { name: 'Mailchimp', icon: 'fab fa-mailchimp' },
    { name: 'Stripe', icon: 'fab fa-stripe' },
    { name: 'PayPal', icon: 'fab fa-paypal' },
    { name: 'Shopify', icon: 'fab fa-shopify' },
    { name: 'WordPress', icon: 'fab fa-wordpress' },
    { name: 'Drupal', icon: 'fab fa-drupal' },
    { name: 'Magento', icon: 'fab fa-magento' },
    { name: 'WooCommerce', icon: 'fab fa-wordpress' },
    { name: 'Squarespace', icon: 'fas fa-square' },
    { name: 'Wix', icon: 'fas fa-window-maximize' },
    { name: 'Webflow', icon: 'fas fa-globe' },
    { name: 'Framer', icon: 'fas fa-cube' },
    { name: 'Sketch', icon: 'fas fa-paint-brush' },
    { name: 'Adobe XD', icon: 'fas fa-vector-square' },
    { name: 'InVision', icon: 'fas fa-eye' },
    { name: 'Marvel', icon: 'fas fa-magic' },
    { name: 'Principle', icon: 'fas fa-cogs' },
    { name: 'Figma', icon: 'fab fa-figma' },
    { name: 'Canva', icon: 'fab fa-canva' },
    { name: 'Unsplash', icon: 'fas fa-camera' },
    { name: 'Pexels', icon: 'fas fa-image' },
    { name: 'Shutterstock', icon: 'fas fa-photo-video' },
    { name: 'Getty Images', icon: 'fas fa-images' },
    { name: 'Dribbble', icon: 'fab fa-dribbble' },
    { name: 'Behance', icon: 'fab fa-behance' },
    { name: 'Pinterest', icon: 'fab fa-pinterest' },
    { name: 'Instagram', icon: 'fab fa-instagram' },
    { name: 'Facebook', icon: 'fab fa-facebook' },
    { name: 'Twitter', icon: 'fab fa-twitter' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin' },
    { name: 'YouTube', icon: 'fab fa-youtube' },
    { name: 'TikTok', icon: 'fab fa-tiktok' },
    { name: 'Snapchat', icon: 'fab fa-snapchat' },
    { name: 'Discord', icon: 'fab fa-discord' },
    { name: 'Telegram', icon: 'fab fa-telegram' },
    { name: 'WhatsApp', icon: 'fab fa-whatsapp' },
    { name: 'Signal', icon: 'fas fa-shield-alt' },
    { name: 'Viber', icon: 'fab fa-viber' },
    { name: 'Skype', icon: 'fab fa-skype' },
    { name: 'Teams', icon: 'fab fa-microsoft' },
    { name: 'Webex', icon: 'fas fa-video' },
    { name: 'GoToMeeting', icon: 'fas fa-users' },
    { name: 'BlueJeans', icon: 'fas fa-video' },
    { name: 'Jitsi', icon: 'fas fa-video' },
    { name: 'Loom', icon: 'fas fa-video' },
    { name: 'OBS', icon: 'fas fa-broadcast-tower' },
    { name: 'Streamlabs', icon: 'fas fa-stream' },
    { name: 'Twitch', icon: 'fab fa-twitch' },
    { name: 'YouTube Live', icon: 'fab fa-youtube' },
    { name: 'Facebook Live', icon: 'fab fa-facebook' },
    { name: 'Instagram Live', icon: 'fab fa-instagram' },
    { name: 'TikTok Live', icon: 'fab fa-tiktok' },
    { name: 'Periscope', icon: 'fas fa-satellite' },
    { name: 'Mixer', icon: 'fas fa-gamepad' },
    { name: 'Steam', icon: 'fab fa-steam' },
    { name: 'Epic Games', icon: 'fas fa-gamepad' },
    { name: 'Origin', icon: 'fas fa-gamepad' },
    { name: 'Uplay', icon: 'fas fa-gamepad' },
    { name: 'GOG', icon: 'fas fa-gamepad' },
    { name: 'Battle.net', icon: 'fas fa-gamepad' },
    { name: 'Xbox', icon: 'fab fa-xbox' },
    { name: 'PlayStation', icon: 'fab fa-playstation' },
    { name: 'Nintendo', icon: 'fas fa-gamepad' },
    { name: 'Spotify', icon: 'fab fa-spotify' },
    { name: 'Apple Music', icon: 'fab fa-apple' },
    { name: 'YouTube Music', icon: 'fab fa-youtube' },
    { name: 'SoundCloud', icon: 'fab fa-soundcloud' },
    { name: 'Pandora', icon: 'fas fa-music' },
    { name: 'Tidal', icon: 'fas fa-music' },
    { name: 'Deezer', icon: 'fas fa-music' },
    { name: 'Amazon Music', icon: 'fab fa-amazon' },
    { name: 'Google Play Music', icon: 'fab fa-google' },
    { name: 'iHeartRadio', icon: 'fas fa-radio' },
    { name: 'Audible', icon: 'fas fa-headphones' },
    { name: 'Podcast', icon: 'fas fa-podcast' },
    { name: 'Anchor', icon: 'fas fa-anchor' },
    { name: 'Spreaker', icon: 'fas fa-microphone' },
    { name: 'Buzzsprout', icon: 'fas fa-broadcast-tower' },
    { name: 'Libsyn', icon: 'fas fa-satellite' },
    { name: 'Castbox', icon: 'fas fa-box' },
    { name: 'Pocket Casts', icon: 'fas fa-mobile-alt' },
    { name: 'Overcast', icon: 'fas fa-cloud' },
    { name: 'Castro', icon: 'fas fa-mobile-alt' },
    { name: 'Downcast', icon: 'fas fa-download' },
    { name: 'iCatcher', icon: 'fas fa-mobile-alt' },
    { name: 'Player FM', icon: 'fas fa-play' },
    { name: 'Stitcher', icon: 'fas fa-mobile-alt' },
    { name: 'TuneIn', icon: 'fas fa-radio' },
    { name: 'Radio.com', icon: 'fas fa-radio' },
    { name: 'SiriusXM', icon: 'fas fa-satellite' },
    { name: 'Pandora', icon: 'fas fa-music' },
    { name: 'Last.fm', icon: 'fas fa-music' },
    { name: 'Shazam', icon: 'fas fa-music' },
    { name: 'Genius', icon: 'fas fa-lightbulb' },
    { name: 'Musixmatch', icon: 'fas fa-music' },
    { name: 'LyricFind', icon: 'fas fa-music' },
    { name: 'AZLyrics', icon: 'fas fa-music' },
    { name: 'MetroLyrics', icon: 'fas fa-music' },
    { name: 'SongMeanings', icon: 'fas fa-music' },
    { name: 'Lyrics.com', icon: 'fas fa-music' },
    { name: 'LyricsMode', icon: 'fas fa-music' },
    { name: 'LyricsFreak', icon: 'fas fa-music' },
    { name: 'LyricsMania', icon: 'fas fa-music' },
    { name: 'LyricsOnDemand', icon: 'fas fa-music' },
    { name: 'LyricsTime', icon: 'fas fa-music' },
    { name: 'LyricsWorld', icon: 'fas fa-music' },
    { name: 'LyricsZone', icon: 'fas fa-music' },
    { name: 'LyricsLand', icon: 'fas fa-music' },
    { name: 'LyricsSpace', icon: 'fas fa-music' },
    { name: 'LyricsPlace', icon: 'fas fa-music' },
    { name: 'LyricsSite', icon: 'fas fa-music' },
    { name: 'LyricsWeb', icon: 'fas fa-music' },
    { name: 'LyricsNet', icon: 'fas fa-music' },
    { name: 'LyricsOnline', icon: 'fas fa-music' },
    { name: 'LyricsOffline', icon: 'fas fa-music' },
    { name: 'LyricsMobile', icon: 'fas fa-music' },
    { name: 'LyricsDesktop', icon: 'fas fa-music' },
    { name: 'LyricsApp', icon: 'fas fa-music' },
    { name: 'LyricsSoftware', icon: 'fas fa-music' },
    { name: 'LyricsProgram', icon: 'fas fa-music' },
    { name: 'LyricsTool', icon: 'fas fa-music' },
    { name: 'LyricsUtility', icon: 'fas fa-music' },
    { name: 'LyricsService', icon: 'fas fa-music' },
    { name: 'LyricsPlatform', icon: 'fas fa-music' },
    { name: 'LyricsSystem', icon: 'fas fa-music' },
    { name: 'LyricsEngine', icon: 'fas fa-music' },
    { name: 'LyricsAPI', icon: 'fas fa-music' },
    { name: 'LyricsSDK', icon: 'fas fa-music' },
    { name: 'LyricsLibrary', icon: 'fas fa-music' },
    { name: 'LyricsFramework', icon: 'fas fa-music' },
    { name: 'LyricsPlugin', icon: 'fas fa-music' },
    { name: 'LyricsExtension', icon: 'fas fa-music' },
    { name: 'LyricsAddon', icon: 'fas fa-music' },
    { name: 'LyricsWidget', icon: 'fas fa-music' },
    { name: 'LyricsComponent', icon: 'fas fa-music' },
    { name: 'LyricsModule', icon: 'fas fa-music' },
    { name: 'LyricsPackage', icon: 'fas fa-music' },
    { name: 'LyricsBundle', icon: 'fas fa-music' },
    { name: 'LyricsCollection', icon: 'fas fa-music' },
    { name: 'LyricsSet', icon: 'fas fa-music' },
    { name: 'LyricsGroup', icon: 'fas fa-music' },
    { name: 'LyricsCategory', icon: 'fas fa-music' },
    { name: 'LyricsType', icon: 'fas fa-music' },
    { name: 'LyricsClass', icon: 'fas fa-music' },
    { name: 'LyricsObject', icon: 'fas fa-music' },
    { name: 'LyricsInstance', icon: 'fas fa-music' },
    { name: 'LyricsVariable', icon: 'fas fa-music' },
    { name: 'LyricsFunction', icon: 'fas fa-music' },
    { name: 'LyricsMethod', icon: 'fas fa-music' },
    { name: 'LyricsProperty', icon: 'fas fa-music' },
    { name: 'LyricsAttribute', icon: 'fas fa-music' },
    { name: 'LyricsParameter', icon: 'fas fa-music' },
    { name: 'LyricsArgument', icon: 'fas fa-music' },
    { name: 'LyricsValue', icon: 'fas fa-music' },
    { name: 'LyricsData', icon: 'fas fa-music' },
    { name: 'LyricsInfo', icon: 'fas fa-music' },
    { name: 'LyricsContent', icon: 'fas fa-music' },
    { name: 'LyricsText', icon: 'fas fa-music' },
    { name: 'LyricsString', icon: 'fas fa-music' },
    { name: 'LyricsNumber', icon: 'fas fa-music' },
    { name: 'LyricsBoolean', icon: 'fas fa-music' },
    { name: 'LyricsArray', icon: 'fas fa-music' },
    { name: 'LyricsList', icon: 'fas fa-music' },
    { name: 'LyricsTable', icon: 'fas fa-music' },
    { name: 'LyricsDatabase', icon: 'fas fa-music' },
    { name: 'LyricsFile', icon: 'fas fa-music' },
    { name: 'LyricsDocument', icon: 'fas fa-music' },
    { name: 'LyricsRecord', icon: 'fas fa-music' },
    { name: 'LyricsEntry', icon: 'fas fa-music' },
    { name: 'LyricsItem', icon: 'fas fa-music' },
    { name: 'LyricsElement', icon: 'fas fa-music' },
    { name: 'LyricsNode', icon: 'fas fa-music' },
    { name: 'LyricsLeaf', icon: 'fas fa-music' },
    { name: 'LyricsBranch', icon: 'fas fa-music' },
    { name: 'LyricsTree', icon: 'fas fa-music' },
    { name: 'LyricsForest', icon: 'fas fa-music' },
    { name: 'LyricsGarden', icon: 'fas fa-music' },
    { name: 'LyricsPark', icon: 'fas fa-music' },
    { name: 'LyricsField', icon: 'fas fa-music' },
    { name: 'LyricsMeadow', icon: 'fas fa-music' },
    { name: 'LyricsValley', icon: 'fas fa-music' },
    { name: 'LyricsMountain', icon: 'fas fa-music' },
    { name: 'LyricsHill', icon: 'fas fa-music' },
    { name: 'LyricsPeak', icon: 'fas fa-music' },
    { name: 'LyricsSummit', icon: 'fas fa-music' },
    { name: 'LyricsTop', icon: 'fas fa-music' },
    { name: 'LyricsBottom', icon: 'fas fa-music' },
    { name: 'LyricsLeft', icon: 'fas fa-music' },
    { name: 'LyricsRight', icon: 'fas fa-music' },
    { name: 'LyricsCenter', icon: 'fas fa-music' },
    { name: 'LyricsMiddle', icon: 'fas fa-music' },
    { name: 'LyricsEdge', icon: 'fas fa-music' },
    { name: 'LyricsCorner', icon: 'fas fa-music' },
    { name: 'LyricsSide', icon: 'fas fa-music' },
    { name: 'LyricsFront', icon: 'fas fa-music' },
    { name: 'LyricsBack', icon: 'fas fa-music' },
    { name: 'LyricsInside', icon: 'fas fa-music' },
    { name: 'LyricsOutside', icon: 'fas fa-music' },
    { name: 'LyricsUp', icon: 'fas fa-music' },
    { name: 'LyricsDown', icon: 'fas fa-music' },
    { name: 'LyricsNorth', icon: 'fas fa-music' },
    { name: 'LyricsSouth', icon: 'fas fa-music' },
    { name: 'LyricsEast', icon: 'fas fa-music' },
    { name: 'LyricsWest', icon: 'fas fa-music' },
    { name: 'LyricsNortheast', icon: 'fas fa-music' },
    { name: 'LyricsNorthwest', icon: 'fas fa-music' },
    { name: 'LyricsSoutheast', icon: 'fas fa-music' },
    { name: 'LyricsSouthwest', icon: 'fas fa-music' }
];

// Populate integration wall
function populateIntegrationWall() {
    const grid = document.getElementById('integrationGrid');
    if (!grid) return;

    // Shuffle integrations for variety
    const shuffledIntegrations = [...integrations].sort(() => Math.random() - 0.5);
    
    shuffledIntegrations.forEach((integration, index) => {
        const col = document.createElement('div');
        col.className = 'col-lg-2 col-md-3 col-sm-4 col-6 mb-3';
        
        const item = document.createElement('div');
        item.className = 'integration-item';
        item.setAttribute('data-name', integration.name.toLowerCase());
        
        item.innerHTML = `
            <i class="${integration.icon}"></i>
            <span>${integration.name}</span>
        `;
        
        col.appendChild(item);
        grid.appendChild(col);
        
        // Add staggered animation
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'all 0.3s ease-out';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 50);
        }, index * 50);
    });
}

// Filter integrations
function filterIntegrations() {
    const searchTerm = document.getElementById('integrationSearch').value.toLowerCase();
    const items = document.querySelectorAll('.integration-item');
    
    items.forEach(item => {
        const name = item.getAttribute('data-name');
        const parent = item.parentElement;
        
        if (name.includes(searchTerm)) {
            parent.style.display = 'block';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        } else {
            item.style.opacity = '0.3';
            item.style.transform = 'scale(0.9)';
        }
    });
}

// Smooth scrolling
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll to section function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Navbar scroll effect
function handleNavbarScroll() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(18, 18, 18, 0.98)';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'rgba(18, 18, 18, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
    }
}

// Parallax effect
function handleParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero::before');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
}

// Form handling
function setupFormHandling() {
    const form = document.getElementById('accessForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Request Sent!';
                submitBtn.style.background = 'var(--accent-cyan-dark)';
                
                // Show success message
                showNotification('Thank you! We\'ll send you an invite soon.', 'success');
                
                // Reset form after delay
                setTimeout(() => {
                    form.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 3000);
            }, 2000);
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--accent-bg);
        border: 2px solid var(--accent-cyan);
        border-radius: var(--border-radius);
        padding: 16px 20px;
        color: var(--text-primary);
        box-shadow: var(--shadow-glow);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Add custom styles for app content
const appStyles = `
    <style>
        .app-content {
            height: 100%;
            display: flex;
            flex-direction: column;
        }
        
        .app-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
            padding-bottom: 12px;
            border-bottom: 1px solid rgba(0, 255, 255, 0.2);
        }
        
        .app-header h3 {
            color: var(--text-primary);
            font-size: 18px;
            margin: 0;
        }
        
        .status-indicator {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #28ca42;
        }
        
        .status-indicator.online {
            background: #28ca42;
            box-shadow: 0 0 8px rgba(40, 202, 66, 0.5);
        }
        
        .file-status {
            color: var(--accent-cyan);
            font-size: 12px;
            font-weight: 500;
        }
        
        .unread-count {
            background: var(--accent-cyan);
            color: var(--primary-bg);
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 600;
        }
        
        .workspace-name {
            color: var(--text-secondary);
            font-size: 12px;
        }
        
        .calendar-date {
            color: var(--text-secondary);
            font-size: 12px;
        }
        
        .storage-info {
            color: var(--text-secondary);
            font-size: 12px;
        }
        
        .chat-preview {
            flex: 1;
            overflow-y: auto;
        }
        
        .message {
            display: flex;
            gap: 12px;
            margin-bottom: 16px;
        }
        
        .message-avatar {
            width: 32px;
            height: 32px;
            background: var(--gradient-primary);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--primary-bg);
            font-weight: 600;
            font-size: 12px;
        }
        
        .message-content {
            flex: 1;
        }
        
        .message-content strong {
            color: var(--text-primary);
            font-size: 14px;
        }
        
        .message-content p {
            color: var(--text-secondary);
            font-size: 14px;
            margin: 4px 0;
        }
        
        .timestamp {
            color: var(--text-secondary);
            font-size: 12px;
        }
        
        .typing-indicator {
            color: var(--accent-cyan);
            font-size: 12px;
            font-style: italic;
        }
        
        .design-preview {
            flex: 1;
            background: var(--secondary-bg);
            border-radius: var(--border-radius);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 16px;
        }
        
        .canvas-placeholder {
            text-align: center;
            color: var(--text-secondary);
        }
        
        .canvas-placeholder i {
            font-size: 32px;
            color: var(--accent-cyan);
            margin-bottom: 8px;
        }
        
        .design-elements {
            display: flex;
            gap: 8px;
            justify-content: center;
            margin-top: 16px;
        }
        
        .element {
            width: 20px;
            height: 20px;
            background: var(--accent-cyan);
            border-radius: 4px;
        }
        
        .design-tools {
            display: flex;
            gap: 8px;
        }
        
        .tool-btn {
            background: var(--accent-bg);
            border: 1px solid rgba(0, 255, 255, 0.2);
            color: var(--text-secondary);
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 12px;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .tool-btn.active {
            background: var(--accent-cyan);
            color: var(--primary-bg);
        }
        
        .email-list {
            flex: 1;
            overflow-y: auto;
        }
        
        .email-item {
            display: flex;
            flex-direction: column;
            padding: 12px;
            border-bottom: 1px solid rgba(0, 255, 255, 0.1);
            cursor: pointer;
            transition: var(--transition);
        }
        
        .email-item:hover {
            background: rgba(0, 255, 255, 0.05);
        }
        
        .email-item.unread {
            background: rgba(0, 255, 255, 0.05);
            border-left: 3px solid var(--accent-cyan);
        }
        
        .email-sender {
            color: var(--text-primary);
            font-weight: 600;
            font-size: 14px;
        }
        
        .email-subject {
            color: var(--text-primary);
            font-size: 14px;
            margin: 4px 0;
        }
        
        .email-preview {
            color: var(--text-secondary);
            font-size: 12px;
            margin-bottom: 4px;
        }
        
        .email-time {
            color: var(--text-secondary);
            font-size: 12px;
            align-self: flex-end;
        }
        
        .notion-content {
            flex: 1;
            overflow-y: auto;
        }
        
        .page-title {
            color: var(--text-primary);
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 16px;
        }
        
        .block {
            margin-bottom: 16px;
        }
        
        .block h4 {
            color: var(--text-primary);
            font-size: 16px;
            margin-bottom: 8px;
        }
        
        .block p {
            color: var(--text-secondary);
            font-size: 14px;
            line-height: 1.5;
        }
        
        .block ul {
            color: var(--text-secondary);
            font-size: 14px;
            padding-left: 20px;
        }
        
        .block li {
            margin-bottom: 4px;
        }
        
        .calendar-view {
            flex: 1;
            overflow-y: auto;
        }
        
        .time-slot {
            display: flex;
            gap: 16px;
            margin-bottom: 16px;
            padding: 12px;
            background: var(--accent-bg);
            border-radius: var(--border-radius);
        }
        
        .time {
            color: var(--accent-cyan);
            font-weight: 600;
            font-size: 14px;
            min-width: 60px;
        }
        
        .event {
            flex: 1;
        }
        
        .event-title {
            color: var(--text-primary);
            font-weight: 600;
            font-size: 14px;
            margin-bottom: 4px;
        }
        
        .event-location {
            color: var(--text-secondary);
            font-size: 12px;
        }
        
        .drive-content {
            flex: 1;
            overflow-y: auto;
        }
        
        .file-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
            gap: 16px;
        }
        
        .file-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 16px;
            background: var(--accent-bg);
            border-radius: var(--border-radius);
            cursor: pointer;
            transition: var(--transition);
        }
        
        .file-item:hover {
            background: rgba(0, 255, 255, 0.1);
            transform: translateY(-2px);
        }
        
        .file-item i {
            font-size: 24px;
            color: var(--accent-cyan);
            margin-bottom: 8px;
        }
        
        .file-item span {
            color: var(--text-primary);
            font-size: 12px;
            text-align: center;
            word-break: break-word;
        }
    </style>
`;

// Inject app styles
document.head.insertAdjacentHTML('beforeend', appStyles);
