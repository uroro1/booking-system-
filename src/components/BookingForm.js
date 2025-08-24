import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import { format, addDays, setHours, setMinutes } from 'date-fns';
import { ko } from 'date-fns/locale';
import styled from 'styled-components';
import 'react-calendar/dist/Calendar.css';

const FormContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
`;

const FormSection = styled.div`
  margin-bottom: 30px;
`;

const SectionTitle = styled.h3`
  color: #333;
  margin-bottom: 15px;
  font-size: 1.3rem;
  border-bottom: 2px solid #667eea;
  padding-bottom: 10px;
`;

const CalendarContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
  
  .react-calendar {
    border: none;
    border-radius: 15px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    padding: 20px;
    background: white;
  }
  
  .react-calendar__tile {
    border-radius: 8px;
    margin: 2px;
    padding: 10px;
  }
  
  .react-calendar__tile--active {
    background: #667eea !important;
    color: white;
  }
  
  .react-calendar__tile--now {
    background: #f0f0f0;
  }
`;

const TimeSlotGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 10px;
  margin-top: 20px;
`;

const TimeSlot = styled.button`
  background: ${props => props.selected ? '#667eea' : props.disabled ? '#f5f5f5' : 'white'};
  color: ${props => props.selected ? 'white' : props.disabled ? '#ccc' : '#333'};
  border: 2px solid ${props => props.selected ? '#667eea' : props.disabled ? '#f5f5f5' : '#ddd'};
  padding: 12px 8px;
  border-radius: 10px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    background: ${props => props.selected ? '#667eea' : '#f8f9ff'};
    border-color: #667eea;
    transform: translateY(-2px);
  }
`;

const InputGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  color: #667eea;
  font-size: 1.1rem;
  margin: 20px 0;
`;

const SelectedInfo = styled.div`
  background: #f8f9ff;
  border: 2px solid #667eea;
  border-radius: 10px;
  padding: 15px;
  margin: 20px 0;
  text-align: center;
`;

const BookingForm = ({ onBookingSubmit }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingBookings, setExistingBookings] = useState([]);

  // 기존 예약 데이터 불러오기
  useEffect(() => {
    const savedBookings = localStorage.getItem('bookings');
    if (savedBookings) {
      setExistingBookings(JSON.parse(savedBookings));
    }
  }, []);

  // 시간대 생성 (9시부터 18시까지, 1시간 간격)
  const generateTimeSlots = (date) => {
    if (!date) return [];
    
    const slots = [];
    const startHour = 9;
    const endHour = 18;
    
    for (let hour = startHour; hour < endHour; hour++) {
      const timeSlot = setHours(setMinutes(date, 0), hour);
      const timeString = format(timeSlot, 'HH:mm');
      
      // 이미 예약된 시간인지 확인
      const isBooked = existingBookings.some(booking => 
        booking.date === format(date, 'yyyy-MM-dd') && 
        booking.time === timeString &&
        booking.status !== 'rejected'
      );
      
      slots.push({
        time: timeString,
        value: timeSlot,
        disabled: isBooked
      });
    }
    
    return slots;
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (timeSlot) => {
    if (!timeSlot.disabled) {
      setSelectedTime(timeSlot);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime || !name.trim()) {
      alert('모든 필수 항목을 입력해주세요.');
      return;
    }

    setIsSubmitting(true);

    // 실제 서비스에서는 API 호출을 여기에 추가
    await new Promise(resolve => setTimeout(resolve, 2000));

    const booking = {
      name: name.trim(),
      birthDate: birthDate || null,
      date: format(selectedDate, 'yyyy-MM-dd'),
      time: selectedTime.time,
      datetime: selectedTime.value.toISOString()
    };

    onBookingSubmit(booking);
    
    // 폼 초기화
    setSelectedDate(null);
    setSelectedTime(null);
    setName('');
    setBirthDate('');
    setIsSubmitting(false);
  };

  const timeSlots = generateTimeSlots(selectedDate);

  return (
    <FormContainer>
      <form onSubmit={handleSubmit}>
        <FormSection>
          <SectionTitle>📅 날짜 선택</SectionTitle>
          <CalendarContainer>
            <Calendar
              onChange={handleDateChange}
              value={selectedDate}
              minDate={new Date()}
              maxDate={addDays(new Date(), 30)}
              locale={ko}
              formatDay={(locale, date) => format(date, 'd')}
            />
          </CalendarContainer>
        </FormSection>

        {selectedDate && (
          <FormSection>
            <SectionTitle>⏰ 시간 선택</SectionTitle>
            <TimeSlotGrid>
              {timeSlots.map((slot, index) => (
                <TimeSlot
                  key={index}
                  selected={selectedTime && selectedTime.time === slot.time}
                  disabled={slot.disabled}
                  onClick={() => handleTimeSelect(slot)}
                >
                  {slot.time}
                  {slot.disabled && <div style={{fontSize: '0.7rem', marginTop: '2px'}}>예약됨</div>}
                </TimeSlot>
              ))}
            </TimeSlotGrid>
          </FormSection>
        )}

        {selectedDate && selectedTime && (
          <SelectedInfo>
            <strong>선택된 예약:</strong> {format(selectedDate, 'yyyy년 MM월 dd일')} {selectedTime.time}
          </SelectedInfo>
        )}

        <FormSection>
          <SectionTitle>👤 예약자 정보</SectionTitle>
          <InputGroup>
            <Label htmlFor="name">이름 *</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름을 입력하세요"
              required
            />
          </InputGroup>
          
          <InputGroup>
            <Label htmlFor="birthDate">생년월일 (선택사항)</Label>
            <Input
              id="birthDate"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />
          </InputGroup>
        </FormSection>

        {isSubmitting && (
          <LoadingMessage>
            예약을 처리하고 있습니다. 잠시만 기다려주세요...
          </LoadingMessage>
        )}

        <SubmitButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? '예약 처리 중...' : '예약 신청하기'}
        </SubmitButton>
      </form>
    </FormContainer>
  );
};

export default BookingForm;
