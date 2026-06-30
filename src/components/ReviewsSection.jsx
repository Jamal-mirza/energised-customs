import React from 'react';
import { Star, ShieldCheck, ThumbsUp } from 'lucide-react';

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: 'Mark H.',
      rating: 5,
      date: 'Yesterday',
      title: 'Super fast shipping!',
      text: 'Ordered a replacement wing mirror for my Renault Trafic at 3 PM, it arrived by DPD at 10 AM the next day. Fit was absolutely perfect and took 10 minutes to install. Saved me a fortune compared to dealership prices.',
      verified: true
    },
    {
      id: 2,
      name: 'Sarah T.',
      rating: 5,
      date: '3 days ago',
      title: 'Reg plate finder is brilliant',
      text: 'Car parts are so confusing but the license plate lookup made it simple. Found the exact brake discs and pads for my Golf GTI. The website guaranteed it would fit, and it did. Superb service!',
      verified: true
    },
    {
      id: 3,
      name: 'David L.',
      rating: 5,
      date: '1 week ago',
      title: 'Excellent quality & price',
      text: 'Bought a front wishbone control arm for my Ford Fiesta. The quality matches the original factory part. The delivery was free and arrived next day. I always buy my auto parts from Energized now.',
      verified: true
    }
  ];

  return (
    <section className="reviews-section" style={{ padding: '4.5rem 0', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        
        {/* Header Trustpilot style */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Customer Feedback</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>See why over 12,000 UK drivers trust Energized Customs.</p>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'rgba(0,0,0,0.15)', padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--text-primary)' }}>Excellent</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} style={{ width: '20px', height: '20px', backgroundColor: '#00b67a', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center' }}>
                  <Star size={12} fill="#fff" color="#00b67a" />
                </div>
              ))}
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Trustpilot <strong>4.9 / 5</strong>
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {reviews.map(rev => (
            <div 
              key={rev.id} 
              className="review-card" 
              style={{ 
                backgroundColor: 'var(--bg-tertiary)', 
                border: '1px solid var(--border-color)', 
                borderRadius: 'var(--radius-lg)', 
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                position: 'relative'
              }}
            >
              {/* Star rating & Date */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#00b67a" color="#00b67a" />
                  ))}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.date}</span>
              </div>

              {/* Title & Text */}
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  "{rev.title}"
                </h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {rev.text}
                </p>
              </div>

              {/* User Info */}
              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', fontSize: '0.8rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{rev.name}</span>
                {rev.verified && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#00b67a', fontWeight: 500 }}>
                    <ShieldCheck size={14} />
                    Verified Buyer
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
