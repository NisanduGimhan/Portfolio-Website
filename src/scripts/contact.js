export function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  
  const successModal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');
  const modalOverlay = document.querySelector('.modal-overlay');
  
  // Form validation
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate name
    if (nameInput.value.trim() === '') {
      showError(nameInput, nameError, 'Name is required');
      isValid = false;
    } else {
      hideError(nameInput, nameError);
    }
    
    // Validate email
    if (emailInput.value.trim() === '') {
      showError(emailInput, emailError, 'Email is required');
      isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
      showError(emailInput, emailError, 'Please enter a valid email address');
      isValid = false;
    } else {
      hideError(emailInput, nameError);
    }
    
    // Validate message
    if (messageInput.value.trim() === '') {
      showError(messageInput, messageError, 'Message is required');
      isValid = false;
    } else {
      hideError(messageInput, messageError);
    }
    
    // Submit form if valid
    if (isValid) {
      // Simulate form submission
      simulateFormSubmission();
    }
  });
  
  // Show error message
  function showError(input, errorElement, message) {
    input.classList.add('border-error-500');
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
  }
  
  // Hide error message
  function hideError(input, errorElement) {
    input.classList.remove('border-error-500');
    errorElement.textContent = '';
    errorElement.classList.add('hidden');
  }
  
  // Validate email format
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  // Simulate form submission
  function simulateFormSubmission() {
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
    submitButton.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
      // Reset form
      contactForm.reset();
      
      // Reset button
      submitButton.innerHTML = originalButtonText;
      submitButton.disabled = false;
      
      // Show success modal
      showSuccessModal();
    }, 1500);
  }
  
  // Show success modal
  function showSuccessModal() {
    successModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }
  
  // Hide success modal
  function hideSuccessModal() {
    successModal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
  
  // Handle modal close button
  modalClose.addEventListener('click', hideSuccessModal);
  
  // Handle modal overlay click
  modalOverlay.addEventListener('click', hideSuccessModal);
  
  // Handle ESC key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !successModal.classList.contains('hidden')) {
      hideSuccessModal();
    }
  });
}