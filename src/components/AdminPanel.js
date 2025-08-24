import React, { useState } from 'react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import styled from 'styled-components';

const AdminContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
`;

const AdminHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const AdminTitle = styled.h2`
  color: #333;
  margin-bottom: 10px;
`;

const AdminSubtitle = styled.p`
  color: #666;
  font-size: 1.1rem;
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  background: ${props => props.active ? '#667eea' : '#f5f5f5'};
  color: ${props => props.active ? 'white' : '#333'};
  border: none;
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.active ? '#667eea' : '#e0e0e0'};
  }
`;

const BookingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const BookingCard = styled.div`
  border: 2px solid ${props => {
    switch(props.status) {
      case 'pending': return '#ffd700';
      case 'confirmed': return '#28a745';
      case 'rejected': return '#dc3545';
      default: return '#ddd';
    }
  }};
  border-radius: 15px;
  padding: 20px;
  background: ${props => {
    switch(props.status) {
      case 'pending': return '#fffbf0';
      case 'confirmed': return '#f8fff8';
      case 'rejected': return '#fff8f8';
      default: return 'white';
    }
  }};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
`;

const BookingHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const BookingInfo = styled.div`
  flex: 1;
`;

const CustomerName = styled.h3`
  color: #333;
  margin: 0 0 5px 0;
  font-size: 1.2rem;
`;

const BookingDateTime = styled.p`
  color: #666;
  margin: 0;
  font-size: 1rem;
`;

const StatusBadge = styled.span`
  background: ${props => {
    switch(props.status) {
      case 'pending': return '#ffd700';
      case 'confirmed': return '#28a745';
      case 'rejected': return '#dc3545';
      default: return '#6c757d';
    }
  }};
  color: ${props => props.status === 'pending' ? '#333' : 'white'};
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const BookingDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 15px;
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const DetailLabel = styled.span`
  font-size: 0.8rem;
  color: #666;
  margin-bottom: 3px;
`;

const DetailValue = styled.span`
  font-size: 1rem;
  color: #333;
  font-weight: 500;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
`;

const ActionButton = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &.confirm {
    background: #28a745;
    color: white;
    
    &:hover {
      background: #218838;
    }
  }
  
  &.reject {
    background: #dc3545;
    color: white;
    
    &:hover {
      background: #c82333;
    }
  }
  
  &.delete {
    background: #6c757d;
    color: white;
    
    &:hover {
      background: #5a6268;
    }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #666;
`;

const EmptyIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 15px;
`;

const AdminPanel = ({ bookings, onStatusUpdate }) => {
  const [filter, setFilter] = useState('all');

  const filteredBookings = bookings.filter(booking => {
    switch(filter) {
      case 'pending':
        return booking.status === 'pending';
      case 'confirmed':
        return booking.status === 'confirmed';
      case 'rejected':
        return booking.status === 'rejected';
      default:
        return true;
    }
  });

  const handleStatusUpdate = (bookingId, status) => {
    onStatusUpdate(bookingId, status);
  };

  const handleDelete = (bookingId) => {
    if (window.confirm('정말로 이 예약을 삭제하시겠습니까?')) {
      // 실제로는 API 호출로 삭제 처리
      console.log('Delete booking:', bookingId);
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'pending': return '대기중';
      case 'confirmed': return '확인됨';
      case 'rejected': return '거절됨';
      default: return '알 수 없음';
    }
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'yyyy년 MM월 dd일 EEEE', { locale: ko });
    } catch {
      return dateString;
    }
  };

  return (
    <AdminContainer>
      <AdminHeader>
        <AdminTitle>🔧 관리자 패널</AdminTitle>
        <AdminSubtitle>예약 현황을 확인하고 관리하세요</AdminSubtitle>
      </AdminHeader>

      <FilterContainer>
        <FilterButton 
          active={filter === 'all'} 
          onClick={() => setFilter('all')}
        >
          전체 ({bookings.length})
        </FilterButton>
        <FilterButton 
          active={filter === 'pending'} 
          onClick={() => setFilter('pending')}
        >
          대기중 ({bookings.filter(b => b.status === 'pending').length})
        </FilterButton>
        <FilterButton 
          active={filter === 'confirmed'} 
          onClick={() => setFilter('confirmed')}
        >
          확인됨 ({bookings.filter(b => b.status === 'confirmed').length})
        </FilterButton>
        <FilterButton 
          active={filter === 'rejected'} 
          onClick={() => setFilter('rejected')}
        >
          거절됨 ({bookings.filter(b => b.status === 'rejected').length})
        </FilterButton>
      </FilterContainer>

      <BookingList>
        {filteredBookings.length === 0 ? (
          <EmptyState>
            <EmptyIcon>📭</EmptyIcon>
            <h3>예약이 없습니다</h3>
            <p>새로운 예약이 들어오면 여기에 표시됩니다.</p>
          </EmptyState>
        ) : (
          filteredBookings.map(booking => (
            <BookingCard key={booking.id} status={booking.status}>
              <BookingHeader>
                <BookingInfo>
                  <CustomerName>{booking.name}</CustomerName>
                  <BookingDateTime>
                    {formatDate(booking.date)} {booking.time}
                  </BookingDateTime>
                </BookingInfo>
                <StatusBadge status={booking.status}>
                  {getStatusText(booking.status)}
                </StatusBadge>
              </BookingHeader>

              <BookingDetails>
                <DetailItem>
                  <DetailLabel>예약일시</DetailLabel>
                  <DetailValue>{formatDate(booking.date)} {booking.time}</DetailValue>
                </DetailItem>
                {booking.birthDate && (
                  <DetailItem>
                    <DetailLabel>생년월일</DetailLabel>
                    <DetailValue>{booking.birthDate}</DetailValue>
                  </DetailItem>
                )}
                <DetailItem>
                  <DetailLabel>신청일시</DetailLabel>
                  <DetailValue>
                    {format(new Date(booking.createdAt), 'yyyy-MM-dd HH:mm')}
                  </DetailValue>
                </DetailItem>
                {booking.updatedAt && (
                  <DetailItem>
                    <DetailLabel>처리일시</DetailLabel>
                    <DetailValue>
                      {format(new Date(booking.updatedAt), 'yyyy-MM-dd HH:mm')}
                    </DetailValue>
                  </DetailItem>
                )}
              </BookingDetails>

              <ActionButtons>
                {booking.status === 'pending' && (
                  <>
                    <ActionButton 
                      className="confirm"
                      onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                    >
                      ✅ 확인
                    </ActionButton>
                    <ActionButton 
                      className="reject"
                      onClick={() => handleStatusUpdate(booking.id, 'rejected')}
                    >
                      ❌ 거절
                    </ActionButton>
                  </>
                )}
                <ActionButton 
                  className="delete"
                  onClick={() => handleDelete(booking.id)}
                >
                  🗑️ 삭제
                </ActionButton>
              </ActionButtons>
            </BookingCard>
          ))
        )}
      </BookingList>
    </AdminContainer>
  );
};

export default AdminPanel;
