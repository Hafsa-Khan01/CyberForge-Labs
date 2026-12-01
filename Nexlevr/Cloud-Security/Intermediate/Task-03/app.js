import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const form = document.querySelector('#booking-form');
const submitButton = document.querySelector('#submit-button');
const message = document.querySelector('#form-message');
const dateInput = form.elements.event_date;
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;

const config = window.APP_CONFIG || {};
const configured = Boolean(config.supabaseUrl && config.supabaseAnonKey);
const supabase = configured ? createClient(config.supabaseUrl, config.supabaseAnonKey) : null;

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!configured) {
    showMessage('The database connection is not configured yet. Add the GitHub Actions secrets and redeploy.', true);
    return;
  }

  const data = new FormData(form);
  const booking = {
    full_name: String(data.get('full_name')).trim(),
    email: String(data.get('email')).trim().toLowerCase(),
    event_date: String(data.get('event_date')),
    guests: Number(data.get('guests')),
    notes: String(data.get('notes') || '').trim() || null
  };

  if (!booking.full_name || !booking.email || !booking.event_date ||
      booking.guests < 1 || booking.guests > 6 || booking.notes?.length > 500) {
    showMessage('Please check the form details and try again.', true);
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Sending request…';
  showMessage('');

  try {
    const { error } = await supabase.from('bookings').insert(booking);
    if (error) throw error;
    form.reset();
    dateInput.min = localToday;
    showMessage('Your booking request has been received.');
  } catch (error) {
    console.error('Booking submission failed:', error);
    showMessage('We could not save your request. Please check the details and try again.', true);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send booking request <span aria-hidden="true">↗</span>';
  }
});
