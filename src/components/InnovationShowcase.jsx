import React, { useState, useRef, useEffect } from 'react';
import { X, Bot, BarChart3, Workflow, Send, ShieldCheck, Zap, ArrowRight, ShoppingCart, Info } from 'lucide-react';

export default function InnovationShowcase({ isOpen, onClose, onAddToCart }) {
  const [activeTab, setActiveTab] = useState('ai-agent');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: "Hello! I am the Energized AI Parts Assistant. I can help you find compatible parts. What vehicle or part are you looking for today? (Try typing: 'Transit mirror', 'Golf brakes', or 'Corsa mirror')" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  if (!isOpen) return null;

  // Simulated AI Chatbot logic
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setChatInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      setIsTyping(false);
      const query = userText.toLowerCase();
      let botResponse = {};

      if (query.includes('transit') || query.includes('mirror') && query.includes('transit')) {
        botResponse = {
          sender: 'bot',
          text: "I found 1 matching part for a Ford Transit in our warehouse:\n\n**Ford Transit Van Mk7 Manual Short Arm Mirror (Driver Side)** - £39.95.\n\nWould you like me to add this to your cart?",
          action: {
            label: 'Add Transit Mirror - £39.95',
            product: {
              id: 'van-5',
              title: 'Ford Transit Van Mk7 4/2006-> Manual Short Arm Wing Door Mirror Drivers Side',
              brand: 'Energized OEM',
              price: 39.95,
              image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=600'
            }
          }
        };
      } else if (query.includes('golf') && (query.includes('brake') || query.includes('disc') || query.includes('pad'))) {
        botResponse = {
          sender: 'bot',
          text: "I found 2 premium Brembo brake components matching a Volkswagen Golf:\n\n1. **Brembo Coated Front Brake Discs (Pair)** - £89.99\n2. **Brembo Premium Front Brake Pads (Axle Set)** - £39.99\n\nWhich one would you like to add?",
          actions: [
            {
              label: 'Add Brembo Discs - £89.99',
              product: {
                id: 'prod-12',
                title: 'Brembo coated Front Brake Discs (Pair)',
                brand: 'Brembo',
                price: 89.99,
                image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=600'
              }
            },
            {
              label: 'Add Brembo Pads - £39.99',
              product: {
                id: 'prod-13',
                title: 'Brembo Premium Front Brake Pads (Axle Set)',
                brand: 'Brembo',
                price: 39.99,
                image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600'
              }
            }
          ]
        };
      } else if (query.includes('corsa') && (query.includes('mirror') || query.includes('glass'))) {
        botResponse = {
          sender: 'bot',
          text: "I found the matching mirror glass in stock:\n\n**Replacement Wing Mirror Glass (Driver Side) for Vauxhall Corsa** - £12.49.\n\nClick below to add it to your cart.",
          action: {
            label: 'Add Corsa Glass - £12.49',
            product: {
              id: 'prod-2',
              title: 'Replacement Wing Mirror Glass (Driver Side - Right)',
              brand: 'Energized OEM',
              price: 12.49,
              image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=600'
            }
          }
        };
      } else {
        botResponse = {
          sender: 'bot',
          text: "I couldn't find a specific part match for that query. You can ask me to find parts by typing: \n- *'Transit mirror'*\n- *'Golf brakes'*\n- *'Corsa mirror glass'*\n\nOr search for any part in the main catalog!"
        };
      }

      setChatMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const executeAction = (product) => {
    onAddToCart(product);
    setChatMessages(prev => [...prev, { 
      sender: 'bot', 
      text: `🛒 Added **${product.title}** to your shopping cart!` 
    }]);
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 2000 }}>
      <div 
        className="modal-container" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '960px', height: '80vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
      >
        {/* Header */}
        <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-secondary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'linear-gradient(135deg, var(--brand-color) 0%, #ff8c42 100%)', padding: '0.5rem', borderRadius: 'var(--radius-md)', display: 'flex', color: '#fff' }}>
              <Bot size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem' }}>Tech & AI Innovation Showcase</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Prototype dashboard built for the Graduate Technology & AI Innovation Associate role.
              </p>
            </div>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
          <button 
            className="tab-btn" 
            onClick={() => setActiveTab('ai-agent')}
            style={{ 
              flex: 1, 
              padding: '1rem', 
              textAlign: 'center', 
              fontWeight: 600, 
              fontSize: '0.9rem',
              color: activeTab === 'ai-agent' ? 'var(--brand-color)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'ai-agent' ? '2px solid var(--brand-color)' : 'none',
              backgroundColor: activeTab === 'ai-agent' ? 'rgba(255,255,255,0.02)' : 'transparent'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Bot size={16} />
              AI Parts Finder
            </div>
          </button>
          <button 
            className="tab-btn" 
            onClick={() => setActiveTab('analytics')}
            style={{ 
              flex: 1, 
              padding: '1rem', 
              textAlign: 'center', 
              fontWeight: 600, 
              fontSize: '0.9rem',
              color: activeTab === 'analytics' ? 'var(--brand-color)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'analytics' ? '2px solid var(--brand-color)' : 'none',
              backgroundColor: activeTab === 'analytics' ? 'rgba(255,255,255,0.02)' : 'transparent'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <BarChart3 size={16} />
              Business Intelligence
            </div>
          </button>
          <button 
            className="tab-btn" 
            onClick={() => setActiveTab('automation')}
            style={{ 
              flex: 1, 
              padding: '1rem', 
              textAlign: 'center', 
              fontWeight: 600, 
              fontSize: '0.9rem',
              color: activeTab === 'automation' ? 'var(--brand-color)' : 'var(--text-secondary)',
              borderBottom: activeTab === 'automation' ? '2px solid var(--brand-color)' : 'none',
              backgroundColor: activeTab === 'automation' ? 'rgba(255,255,255,0.02)' : 'transparent'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Workflow size={16} />
              Workflow Automation
            </div>
          </button>
        </div>

        {/* Content Area */}
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '2rem', backgroundColor: 'var(--bg-secondary)' }}>
          
          {/* --- TAB 1: AI PARTS FINDER CHATBOT --- */}
          {activeTab === 'ai-agent' && (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', backgroundColor: 'rgba(243, 112, 33, 0.05)', border: '1px solid rgba(243, 112, 33, 0.15)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <Info size={16} style={{ color: 'var(--brand-color)', flexShrink: 0 }} />
                <span>
                  <strong>AI Integration Demo:</strong> This chatbot simulates how we can connect an LLM to the Energized Customs warehouse database. Customers can chat in plain English instead of searching complex catalogs, reducing friction and bounce rates.
                </span>
              </div>
              
              {/* Chat Log */}
              <div style={{ flexGrow: 1, minHeight: '250px', maxHeight: '350px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {chatMessages.map((msg, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                    <div 
                      style={{ 
                        backgroundColor: msg.sender === 'user' ? 'var(--brand-color)' : 'var(--bg-tertiary)',
                        color: 'var(--text-primary)',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '0.9rem',
                        whiteSpace: 'pre-line',
                        border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)'
                      }}
                    >
                      {msg.text}
                    </div>

                    {/* Chat Action buttons */}
                    {msg.action && (
                      <button 
                        className="btn-primary btn" 
                        onClick={() => executeAction(msg.action.product)}
                        style={{ marginTop: '0.5rem', alignSelf: 'flex-start', padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                      >
                        <ShoppingCart size={14} />
                        {msg.action.label}
                      </button>
                    )}
                    
                    {msg.actions && (
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                        {msg.actions.map((act, aIdx) => (
                          <button 
                            key={aIdx}
                            className="btn-glass btn" 
                            onClick={() => executeAction(act.product)}
                            style={{ padding: '0.5rem 1.0rem', fontSize: '0.8rem', borderColor: 'var(--brand-color)' }}
                          >
                            <ShoppingCart size={14} style={{ color: 'var(--brand-color)' }} />
                            {act.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && (
                  <div style={{ alignSelf: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="loading-spinner-small" style={{ width: '12px', height: '12px' }} />
                    AI Assistant is typing...
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Type a message... (e.g., 'Transit mirror')"
                  className="search-input"
                  style={{ padding: '0.75rem 1rem' }}
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isTyping}
                />
                <button type="submit" className="btn-primary btn" style={{ width: '50px', padding: 0 }} disabled={isTyping}>
                  <Send size={18} />
                </button>
              </form>
            </div>
          )}

          {/* --- TAB 2: BUSINESS INTELLIGENCE DASHBOARD --- */}
          {activeTab === 'analytics' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.15)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <BarChart3 size={16} style={{ color: 'var(--success-color)', flexShrink: 0 }} />
                <span>
                  <strong>Data & Business Intelligence:</strong> Demonstrating how we can collect data to measure the financial impact of our digital solutions.
                </span>
              </div>

              {/* Stats Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                
                {/* Stat 1 */}
                <div style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', textAlign: 'center' }}>
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Return Rate Reduction
                  </h4>
                  <div style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'var(--success-color)' }}>-87.5%</div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    With plate compatibility check
                  </p>
                </div>

                {/* Stat 2 */}
                <div style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', textAlign: 'center' }}>
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Fulfillment Speed Up
                  </h4>
                  <div style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'var(--brand-color)' }}>20x Faster</div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Using n8n dispatch automation
                  </p>
                </div>

                {/* Stat 3 */}
                <div style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', textAlign: 'center' }}>
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    AOV Lift
                  </h4>
                  <div style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'var(--success-color)' }}>+18.3%</div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Through cart progress gamification
                  </p>
                </div>

              </div>

              {/* BI Chart: Return Rate */}
              <div style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                  Customer Return Rate Analysis (Impact of License Plate Search)
                </h4>
                
                {/* Bar Chart Mock */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  
                  {/* Bar 1 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                      <span>Manual Vehicle Browsing (Previous)</span>
                      <strong style={{ color: 'var(--error-color)' }}>12.0% Return Rate</strong>
                    </div>
                    <div style={{ width: '100%', height: '24px', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                      <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--error-color)', opacity: 0.8 }} />
                    </div>
                  </div>

                  {/* Bar 2 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                      <span>Plate Search & Guaranteed Fitment (New)</span>
                      <strong style={{ color: 'var(--success-color)' }}>1.5% Return Rate</strong>
                    </div>
                    <div style={{ width: '100%', height: '24px', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                      <div style={{ width: '12.5%', height: '100%', backgroundColor: 'var(--success-color)' }} />
                    </div>
                  </div>

                </div>
                
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem', lineHeight: 1.4 }}>
                  💡 **Business Benefit:** Reducing returns from 12% to 1.5% saves an estimated **£3,200 per month** in reverse logistics shipping costs and restocking labor.
                </p>
              </div>
            </div>
          )}

          {/* --- TAB 3: WORKFLOW AUTOMATION --- */}
          {activeTab === 'automation' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', backgroundColor: 'rgba(243, 112, 33, 0.05)', border: '1px solid rgba(243, 112, 33, 0.15)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <Zap size={16} style={{ color: 'var(--brand-color)', flexShrink: 0 }} />
                <span>
                  <strong>Process Automation (n8n / Make Workflow):</strong> Demonstrating how we can automate manual operations. We can replace manual order entry with an automated workflow.
                </span>
              </div>

              {/* Workflow Map */}
              <div style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '2.5rem 1.5rem' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '2rem', textAlign: 'center', color: 'var(--text-primary)' }}>
                  Automated Order Fulfillment & Shipping Workflow
                </h4>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                  
                  {/* Step 1 */}
                  <div style={{ flex: 1, minWidth: '140px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--brand-color)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                      1. Trigger
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Shopify Order</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Customer buys part</div>
                  </div>

                  <ArrowRight size={16} style={{ color: 'var(--text-muted)' }} />

                  {/* Step 2 */}
                  <div style={{ flex: 1, minWidth: '140px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--brand-color)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                      2. Filter & AI
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Fraud Check</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Auto-verify fraud</div>
                  </div>

                  <ArrowRight size={16} style={{ color: 'var(--text-muted)' }} />

                  {/* Step 3 */}
                  <div style={{ flex: 1, minWidth: '140px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--brand-color)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                      3. API Action
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>DPD Shipping</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Generate label</div>
                  </div>

                  <ArrowRight size={16} style={{ color: 'var(--text-muted)' }} />

                  {/* Step 4 */}
                  <div style={{ flex: 1, minWidth: '140px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--brand-color)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                      4. Dispatch
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>SMS & Email</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Send tracking link</div>
                  </div>

                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
                  <h5 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Before Automation:</h5>
                  <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <li>Order manually copied to shipping portal (5 mins)</li>
                    <li>Manual check of inventory stock (2 mins)</li>
                    <li>Manual label printing and booking (5 mins)</li>
                    <li>Manual copy-paste of tracking email (3 mins)</li>
                  </ul>
                </div>
                <div style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
                  <h5 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--success-color)' }}>After Automation:</h5>
                  <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <li>Instant trigger upon Shopify checkout (0s)</li>
                    <li>Automatic stock reservation in ERP (1s)</li>
                    <li>DPD API books shipment and prints label (2s)</li>
                    <li>Klaviyo / Twilio sends tracking link (1s)</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
