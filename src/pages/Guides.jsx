import React, { useState } from 'react';
import { 
  Search, 
  Smartphone, 
  Tablet, 
  Laptop, 
  Wifi, 
  Mail, 
  Camera,
  Phone,
  MessageSquare,
  Shield,
  Clock,
  Star
} from 'lucide-react';

function Guides() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGuide, setSelectedGuide] = useState(null);

  const guides = [
    {
      id: 'setup-wifi',
      title: 'How to Connect to Wi-Fi',
      category: 'Internet',
      icon: Wifi,
      difficulty: 'Beginner',
      rating: 4.8,
      duration: '5 minutes',
      description: 'Learn how to connect your device to your home Wi-Fi network.',
      steps: [
        'Open Settings on your device',
        'Look for "Wi-Fi" or "Network" options',
        'Make sure Wi-Fi is turned ON (you should see a blue toggle)',
        'Wait for available networks to appear',
        'Find your home network name (it might be on your router)',
        'Tap on your network name',
        'Enter your Wi-Fi password (also on router sticker)',
        'Tap "Connect" or "Join"',
        'Wait for the checkmark or "Connected" message'
      ],
      tips: [
        'Your Wi-Fi password is usually on a sticker on your router',
        'If you can\'t find your network, try moving closer to the router',
        'The Wi-Fi icon should appear at the top of your screen when connected'
      ]
    },
    {
      id: 'send-email',
      title: 'Sending Your First Email',
      category: 'Communication',
      icon: Mail,
      difficulty: 'Beginner',
      rating: 4.6,
      duration: '8 minutes',
      description: 'Step-by-step guide to writing and sending emails.',
      steps: [
        'Find and open your email app (Mail, Gmail, or Yahoo)',
        'Look for a "+" or "Compose" button',
        'Tap "Compose" to start a new email',
        'In the "To" field, type the recipient\'s email address',
        'Tap in the "Subject" line and type what your email is about',
        'Tap in the large text area to write your message',
        'When finished, look for "Send" button (usually blue)',
        'Tap "Send" to deliver your email',
        'You should see a "Message Sent" confirmation'
      ],
      tips: [
        'Double-check the email address before sending',
        'Keep your subject line short and clear',
        'Your sent emails are automatically saved in "Sent" folder'
      ]
    },
    {
      id: 'make-video-call',
      title: 'Making Video Calls',
      category: 'Communication',
      icon: Phone,
      difficulty: 'Intermediate',
      rating: 4.5,
      duration: '10 minutes',
      description: 'Connect with family through video calls using FaceTime or other apps.',
      steps: [
        'Open FaceTime (iPhone/iPad) or Google Meet (Android)',
        'Find the contact you want to call',
        'Tap the video camera icon next to their name',
        'Wait for them to answer (you\'ll see "Calling..." message)',
        'When connected, you\'ll see their face on screen',
        'Speak normally - they can hear you through the microphone',
        'To end the call, tap the red phone icon',
        'The call will disconnect and return to your contacts'
      ],
      tips: [
        'Make sure you have good lighting on your face',
        'Hold the device at eye level for the best angle',
        'Check that your Wi-Fi connection is stable before calling'
      ]
    },
    {
      id: 'take-photos',
      title: 'Taking and Sharing Photos',
      category: 'Photos',
      icon: Camera,
      difficulty: 'Beginner',
      rating: 4.7,
      duration: '6 minutes',
      description: 'Learn how to take photos and share them with family.',
      steps: [
        'Find and open the Camera app on your device',
        'Point the camera at what you want to photograph',
        'Make sure your subject fits nicely in the screen',
        'Tap the large white circle to take the photo',
        'Review your photo by tapping the small image in the corner',
        'To share, tap the share icon (square with arrow)',
        'Choose how to share: Message, Email, or social media',
        'Select the contact and add a message if desired',
        'Tap "Send" to share your photo'
      ],
      tips: [
        'Clean your camera lens with a soft cloth for clearer photos',
        'Try to have good lighting for better picture quality',
        'You can take multiple photos and choose the best one later'
      ]
    },
    {
      id: 'text-messaging',
      title: 'Sending Text Messages',
      category: 'Communication',
      icon: MessageSquare,
      difficulty: 'Beginner',
      rating: 4.8,
      duration: '4 minutes',
      description: 'Master the basics of text messaging on your phone.',
      steps: [
        'Find and open the Messages app (usually green icon)',
        'Tap the "+" or "Compose" button to start new message',
        'Type the contact\'s name or phone number',
        'Select the correct contact from the suggestions',
        'Tap in the text box at the bottom',
        'Type your message using the on-screen keyboard',
        'Review your message for any mistakes',
        'Tap the arrow or "Send" button (usually blue)',
        'Your message appears in a blue bubble when sent'
      ],
      tips: [
        'You can make text larger in Settings > Display > Text Size',
        'Messages to iPhone users are blue, to other phones are green',
        'Your conversations are saved automatically'
      ]
    },
    {
      id: 'stay-safe-online',
      title: 'Staying Safe Online',
      category: 'Security',
      icon: Shield,
      difficulty: 'Important',
      rating: 4.9,
      duration: '12 minutes',
      description: 'Essential tips to protect yourself from online scams and threats.',
      steps: [
        'Never share passwords with anyone (except trusted family)',
        'Be suspicious of emails asking for personal information',
        'Don\'t click links in suspicious emails or texts',
        'Only shop on websites that start with "https://"',
        'Use different passwords for different accounts',
        'Don\'t download apps from unknown sources',
        'Be careful what personal information you share online',
        'When in doubt, ask a trusted family member for help',
        'Log out of websites when finished, especially on shared devices'
      ],
      tips: [
        'Legitimate companies will never ask for passwords via email',
        'When shopping online, look for a lock icon in the address bar',
        'If something seems too good to be true, it probably is'
      ]
    }
  ];

  const categories = [
    { value: 'all', label: 'All Guides', icon: null },
    { value: 'Communication', label: 'Communication', icon: MessageSquare },
    { value: 'Internet', label: 'Internet', icon: Wifi },
    { value: 'Photos', label: 'Photos', icon: Camera },
    { value: 'Security', label: 'Security', icon: Shield }
  ];

  const filteredGuides = guides.filter(guide => {
    const matchesSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || guide.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return '#28a745';
      case 'Intermediate': return '#ffc107';
      case 'Important': return '#dc3545';
      default: return '#007bff';
    }
  };

  if (selectedGuide) {
    const IconComponent = selectedGuide.icon;
    
    return (
      <div className="container" style={{ padding: '4rem 0' }}>
        <button
          className="btn btn-outline"
          onClick={() => setSelectedGuide(null)}
          style={{ marginBottom: '2rem' }}
        >
          ← Back to All Guides
        </button>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
            <IconComponent size={48} style={{ marginRight: '1rem', color: '#007bff' }} />
            <div>
              <h1>{selectedGuide.title}</h1>
              <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', color: '#666' }}>
                  <Clock size={16} style={{ marginRight: '0.5rem' }} />
                  {selectedGuide.duration}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', color: '#666' }}>
                  <Star size={16} style={{ marginRight: '0.5rem' }} />
                  {selectedGuide.rating}/5
                </div>
                <div style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  backgroundColor: getDifficultyColor(selectedGuide.difficulty) + '20',
                  color: getDifficultyColor(selectedGuide.difficulty)
                }}>
                  {selectedGuide.difficulty}
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '2rem' }}>
            <h2>What You'll Learn</h2>
            <p style={{ fontSize: '1.1rem' }}>{selectedGuide.description}</p>
          </div>

          <div className="card">
            <h2>Step-by-Step Instructions</h2>
            <div style={{ marginBottom: '2rem' }}>
              {selectedGuide.steps.map((step, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  marginBottom: '1.5rem',
                  padding: '1.5rem',
                  backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white',
                  borderRadius: '8px',
                  border: '1px solid #e9ecef'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#007bff',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '1.2rem',
                    marginRight: '1.5rem',
                    flexShrink: 0
                  }}>
                    {index + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{step}</p>
                  </div>
                </div>
              ))}
            </div>

            {selectedGuide.tips && (
              <div style={{
                background: '#e8f4fd',
                border: '1px solid #007bff',
                borderRadius: '8px',
                padding: '1.5rem'
              }}>
                <h3 style={{ color: '#007bff', marginBottom: '1rem' }}>💡 Helpful Tips</h3>
                <ul style={{ paddingLeft: '1.5rem' }}>
                  {selectedGuide.tips.map((tip, index) => (
                    <li key={index} style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <p style={{ marginBottom: '1rem', color: '#666' }}>
              Need more help with this topic?
            </p>
            <a href="/video-support" className="btn btn-primary">
              Get Video Support
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1>Simplified Guides</h1>
      <p style={{ marginBottom: '3rem', fontSize: '1.1rem' }}>
        Easy-to-follow tutorials with large text, clear visuals, and step-by-step instructions 
        for common tech tasks.
      </p>

      {/* Search and Filter */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{ 
          position: 'relative', 
          marginBottom: '2rem', 
          maxWidth: '500px' 
        }}>
          <Search 
            size={20} 
            style={{ 
              position: 'absolute', 
              left: '1rem', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: '#666'
            }} 
          />
          <input
            type="text"
            placeholder="Search guides..."
            className="form-input"
            style={{ paddingLeft: '3rem' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {categories.map(category => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.value}
                className={`btn ${selectedCategory === category.value ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setSelectedCategory(category.value)}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                {IconComponent && <IconComponent size={16} style={{ marginRight: '0.5rem' }} />}
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Guides Grid */}
      {filteredGuides.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <Search size={64} style={{ color: '#ccc', marginBottom: '1rem' }} />
          <h2>No Guides Found</h2>
          <p style={{ color: '#666' }}>
            Try adjusting your search terms or browsing a different category.
          </p>
        </div>
      ) : (
        <div className="card-grid">
          {filteredGuides.map(guide => {
            const IconComponent = guide.icon;
            return (
              <div
                key={guide.id}
                className="card"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedGuide(guide)}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <IconComponent size={40} style={{ marginRight: '1rem', color: '#007bff' }} />
                  <div style={{ flex: 1 }}>
                    <h3>{guide.title}</h3>
                    <div style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      marginTop: '0.5rem',
                      backgroundColor: getDifficultyColor(guide.difficulty) + '20',
                      color: getDifficultyColor(guide.difficulty)
                    }}>
                      {guide.difficulty}
                    </div>
                  </div>
                </div>

                <p style={{ marginBottom: '1rem', color: '#666' }}>
                  {guide.description}
                </p>

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  color: '#666'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Clock size={14} style={{ marginRight: '0.5rem' }} />
                    {guide.duration}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Star size={14} style={{ marginRight: '0.5rem' }} />
                    {guide.rating}/5
                  </div>
                </div>

                <button className="btn btn-outline" style={{ width: '100%' }}>
                  View Guide
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Need Help Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white', 
        padding: '3rem', 
        borderRadius: '12px', 
        textAlign: 'center',
        marginTop: '4rem'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>Still Need Help?</h2>
        <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
          Sometimes you need someone to walk you through it personally. 
          Get live video support from our patient tech experts.
        </p>
        <a href="/video-support" className="btn btn-secondary">
          Get Personal Support
        </a>
      </div>
    </div>
  );
}

export default Guides;