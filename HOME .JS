bookingForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fullName = document.getElementById('fullName')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const lessonDate = document.getElementById('lessonDate')?.value;
  const timeSlot = document.getElementById('timeSlot')?.value;
  const selectedTeacherId = document.getElementById('teacherSelect')?.value;
  const selectedCarId = document.getElementById('carSelect')?.value;
  const notes = document.getElementById('notes')?.value;

  if (!fullName || !email || !lessonDate || !timeSlot || !selectedTeacherId) {
    alert("❌ Please fill all required fields");
    return;
  }
  if (!email.includes('@')) {
    alert("Please enter a valid email address.");
    return;
  }
  
  const selectedTeacher = teachersData.find(t => t.id == selectedTeacherId);
  const selectedCar = carsData.find(c => c.id == selectedCarId);
  
  const bookingData = {
    fullName,
    email,
    lessonDate,
    timeSlot,
    teacherId: parseInt(selectedTeacherId),
    teacherName: selectedTeacher.name,
    school: selectedTeacher.school,
    carId: selectedCar ? parseInt(selectedCarId) : null,
    carName: selectedCar ? selectedCar.name : 'Not specified',
    notes: notes || ''
  };

  try {
    const response = await fetch('http://localhost:3000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData)
    });
    
    if (!response.ok) throw new Error('Failed to save');
    
    alert(`✅ Booking confirmed for ${fullName}!`);
    bookingForm.reset();
  } catch (error) {
    alert("❌ Error submitting booking. Please try again.");
  }
});