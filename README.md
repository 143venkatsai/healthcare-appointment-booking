# Healthcare Appointment Booking Interface

A simple responsive web application built with **React** and **TypeScript** that allows users to view doctors, check their availability, and book appointments. The app uses mocked static JSON data and is styled with Tailwind CSS.

---

## Features

- **Landing Page:**

  - Displays a searchable list of doctors with name, specialization, profile image, and availability status.

- **Doctor Profile Page:**

  - Shows detailed information about a selected doctor including a bio and available appointment slots.
  - Includes a "Book Appointment" button to open the booking form.

- **Book Appointment Form:**

  - Allows users to enter their name, email, and choose an available date/time slot.
  - Includes form validation for required fields and email format.
  - Displays a confirmation message upon successful booking.

- **Responsive design** using Tailwind CSS for a clean and user-friendly UI.

- **Built with:**
  - React (functional components and hooks)
  - TypeScript
  - React Router for navigation
  - Tailwind CSS for styling

---

## Getting Started

1. **Clone the repository:**

2. **Install dependencies:**

3. **Run the development server:**

---

## Customization

- **Add more doctors:**  
  Modify `src/data/doctors.ts` to add/update doctor profiles and availability.

- **Styling:**  
  Tailwind CSS utility classes are used throughout, but can be replaced or extended with your preferred CSS framework or custom styles.

- **Backend:**  
  Currently uses static JSON data, but you can extend this by creating a Node.js/Express API backend.

---

## Form Validation

The booking form includes basic validation for required fields and email format using a simple regex pattern.

---

## Dependencies

- React
- React Router DOM v6
- TypeScript
- Tailwind CSS
- PostCSS & Autoprefixer (for Tailwind)

---

## Future Improvements (optional)

- Connect to a real backend API to fetch doctors and handle appointment bookings.
- Add user authentication.
- Improve form UX with more detailed validations and feedback.
- Implement global state management with React Context or Redux.
- Add pagination or infinite scroll for doctor listings.

---

## License

This project is open source and free to use.

---

## Contact

For questions or suggestions, feel free to reach out.

---

Thank you for checking out this Healthcare Appointment Booking Interface!
