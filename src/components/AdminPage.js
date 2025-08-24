import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import styled from 'styled-components';
import AdminPanel from './AdminPanel';

const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  padding: 20px;
`;

const Header = styled.header`
  text-align: center;
  color: white;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 20px;
`;

const BookingLink = styled(Link)`
  display: inline-block;
  background: rgba(255,255,255,0.2);
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255,255,255,0.3);
    transform: translateY(-2px);
  }
`;

const AdminPage = () => {
  const [bookings, setBookings] = useState([]);

  // 로컬 스토리지에서 예약 데이터 불러오기
  useEffect(() => {
    const savedBookings = localStorage.getItem('bookings');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  // 예약 데이터를 로컬 스토리지에 저장
  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  const updateBookingStatus = (bookingId, status) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, status, updatedAt: new Date().toISOString() }
        : booking
    ));
    
    const booking = bookings.find(b => b.id === bookingId);
    if (status === 'confirmed') {
      toast.success(`${booking.name}님의 예약이 확인되었습니다!`);
    } else if (status === 'rejected') {
      toast.info(`${booking.name}님의 예약이 거절되었습니다.`);
    }
  };

  return (
    <PageContainer>
      <Header>
        <Title>🔧 관리자 패널</Title>
        <Subtitle>예약 현황을 확인하고 관리하세요</Subtitle>
        <BookingLink to="/">예약 페이지로 돌아가기</BookingLink>
      </Header>

      <AdminPanel 
        bookings={bookings} 
        onStatusUpdate={updateBookingStatus} 
      />

      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </PageContainer>
  );
};

export default AdminPage;
