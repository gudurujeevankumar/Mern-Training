import React, { useState } from 'react';
import Footer from './Footer';

export default function Contact() {
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  // Validation errors
  const [errors, setErrors] = useState({});
  // Submitted confirmation state
  const [submittedData, setSubmittedData] = useState(null);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for field on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validate Form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else {
      // Standard email regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please provide a valid email format (e.g. name@domain.com).';
      }
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please specify an inquiry subject.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please write your message or inquiry.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide at least 10 characters in your message.';
    }

    return newErrors;
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const formValidationErrors = validateForm();
    if (Object.keys(formValidationErrors).length > 0) {
      setErrors(formValidationErrors);
      return;
    }

    // Capture submitted info for client-side display
    setSubmittedData({
      fullName: formData.fullName,
      email: formData.email,
      subject: formData.subject,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    // Clear form inputs
    setFormData({
      fullName: '',
      email: '',
      subject: '',
      message: '',
    });
    setErrors({});
  };

  const handleResetConfirmation = () => {
    setSubmittedData(null);
  };

  return (
    <div className="contact-page-wrapper">
      <div className="contact-decor-glow" />

      <div className="contact-container">
        <div className="contact-layout-grid">
          {/* ================================================================
              COLUMN 1: EDITORIAL INTRODUCTION & CONCIERGE INFORMATION
              ================================================================ */}
          <div className="contact-info-col">
            <div className="contact-lead-tag">
              <span>✦ EDITORIAL CONCIERGE &bull; DIRECT DESK</span>
            </div>

            <h1 className="contact-hero-heading">
              Let&rsquo;s Start a <br />
              <span style={{ color: 'var(--highlight-yellow)', fontStyle: 'italic', fontWeight: 400 }}>
                Conversation.
              </span>
            </h1>

            <p className="contact-intro-text">
              Whether you are inquiring about a specific archival piece, requesting styling 
              consultations, or proposing an artisan partnership, our editorial desk 
              welcomes your correspondence.
            </p>

            {/* Direct Contact Details */}
            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="contact-item-icon">
                  <i className="bi bi-geo-alt" />
                </div>
                <div>
                  <div className="contact-item-label">Studio &amp; Showroom</div>
                  <div className="contact-item-value">
                    452 Mercer Street, Soho District<br />
                    New York, NY 10013
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-item-icon">
                  <i className="bi bi-envelope-at" />
                </div>
                <div>
                  <div className="contact-item-label">Direct Correspondence</div>
                  <div className="contact-item-value">
                    concierge@folio-boutique.com
                  </div>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-item-icon">
                  <i className="bi bi-clock-history" />
                </div>
                <div>
                  <div className="contact-item-label">Consultation Hours</div>
                  <div className="contact-item-value">
                    Monday &ndash; Friday: 09:00 &ndash; 18:00 EST<br />
                    Saturday: By Appointment Only
                  </div>
                </div>
              </div>
            </div>

            {/* Boutique Monogram Card */}
            <div className="contact-monogram-card">
              <div className="d-flex align-items-center gap-2 mb-2">
                <span style={{ color: 'var(--highlight-yellow)', fontSize: '1.1rem' }}>✦</span>
                <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--highlight-yellow)', fontWeight: 700 }}>
                  FOLIO ATELIER ETHOS
                </span>
              </div>
              <p className="contact-monogram-quote">
                &ldquo;Every question is an opportunity to share the story of craftsmanship, 
                material origin, and thoughtful living.&rdquo;
              </p>
            </div>
          </div>

          {/* ================================================================
              COLUMN 2: CONTRASTING WARM IVORY CARD WITH CONTROLLED FORM
              ================================================================ */}
          <div className="contact-form-card">
            <div className="contact-form-header">
              <span className="editorial-badge forest mb-2">INQUIRY DISPATCH</span>
              <h2 className="contact-form-title">Send a Dispatch</h2>
              <p className="contact-form-sub">
                Fill in the details below to reach our curatorial team.
              </p>
            </div>

            {/* Success Message Banner */}
            {submittedData ? (
              <div className="contact-success-banner" role="alert">
                <div className="success-icon-circle">
                  <i className="bi bi-check2" />
                </div>
                <h3 className="success-title">Dispatch Received!</h3>
                <p className="success-body">
                  Thank you, <strong>{submittedData.fullName}</strong>. Your message regarding 
                  <em> &ldquo;{submittedData.subject}&rdquo;</em> has been captured on our client desk at {submittedData.timestamp}.
                </p>

                {/* Explicit Client-side Confirmation Note as required by Prompt */}
                <div className="success-client-note">
                  <i className="bi bi-info-circle-fill me-1" />
                  <strong>Demonstration Notice:</strong> This is a client-side confirmation. 
                  All validation criteria were met and your inputs have been securely logged in the local React state. 
                  No external server request or email was dispatched.
                </div>

                <button
                  type="button"
                  className="btn-folio-primary mx-auto"
                  onClick={handleResetConfirmation}
                >
                  <i className="bi bi-pen" />
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Full Name */}
                <div className="form-group-folio">
                  <label htmlFor="fullName" className="form-label-folio">
                    Full Name <span style={{ color: 'var(--accent-orange)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    className={`form-control-folio ${errors.fullName ? 'is-invalid' : ''}`}
                    placeholder="e.g. Vivienne Westwood"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                  {errors.fullName && (
                    <div className="form-error-msg">
                      <i className="bi bi-exclamation-circle-fill" />
                      <span>{errors.fullName}</span>
                    </div>
                  )}
                </div>

                {/* Email Address */}
                <div className="form-group-folio">
                  <label htmlFor="email" className="form-label-folio">
                    Email Address <span style={{ color: 'var(--accent-orange)' }}>*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={`form-control-folio ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="e.g. vivienne@studio.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <div className="form-error-msg">
                      <i className="bi bi-exclamation-circle-fill" />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* Subject */}
                <div className="form-group-folio">
                  <label htmlFor="subject" className="form-label-folio">
                    Subject of Inquiry <span style={{ color: 'var(--accent-orange)' }}>*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className={`form-control-folio ${errors.subject ? 'is-invalid' : ''}`}
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">Select an inquiry topic...</option>
                    <option value="Product Availability & Sizing">Product Availability &amp; Sizing</option>
                    <option value="Private Consultation / Styling">Private Consultation / Styling</option>
                    <option value="Artisan Partnership / Submissions">Artisan Partnership / Submissions</option>
                    <option value="Press & Editorial Inquiries">Press &amp; Editorial Inquiries</option>
                    <option value="Other Bespoke Requests">Other Bespoke Requests</option>
                  </select>
                  {errors.subject && (
                    <div className="form-error-msg">
                      <i className="bi bi-exclamation-circle-fill" />
                      <span>{errors.subject}</span>
                    </div>
                  )}
                </div>

                {/* Message */}
                <div className="form-group-folio">
                  <label htmlFor="message" className="form-label-folio">
                    Message <span style={{ color: 'var(--accent-orange)' }}>*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className={`form-control-folio ${errors.message ? 'is-invalid' : ''}`}
                    placeholder="Tell us about the pieces you are interested in or your project details..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                  {errors.message && (
                    <div className="form-error-msg">
                      <i className="bi bi-exclamation-circle-fill" />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn-folio-submit">
                  <span>Transmit Dispatch</span>
                  <i className="bi bi-send-fill" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
