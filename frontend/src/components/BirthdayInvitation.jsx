import React, { useState, useEffect } from 'react';
import { Gift, MapPin, Calendar, Clock, Users, PartyPopper } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { mockBirthdayData } from '../data/mock';

const BirthdayInvitation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-violet-50 to-indigo-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-purple-200">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex justify-center space-x-8">
            {[
              { id: 'hero', label: 'Trang chủ', icon: PartyPopper },
              { id: 'details', label: 'Chi tiết', icon: Calendar },
              { id: 'schedule', label: 'Lịch trình', icon: Clock },
              { id: 'location', label: 'Địa điểm', icon: MapPin },
              { id: 'thanks', label: 'Lời mời', icon: Gift }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  activeSection === id 
                    ? 'bg-purple-200 text-purple-800' 
                    : 'hover:bg-purple-100 text-purple-600'
                }`}
              >
                <Icon size={16} />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
        <div className={`text-center transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="mb-8">
            <PartyPopper className="mx-auto text-purple-400 animate-pulse" size={48} />
          </div>
          
          <h1 className="text-7xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent mb-6">
            🎉 SINH NHẬT 🎉
          </h1>
          
          <h2 className="text-5xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent mb-4">
            {mockBirthdayData.celebrant.name}
          </h2>
          
          <div className="text-3xl font-semibold text-purple-600 mb-4">
            Tuổi {mockBirthdayData.celebrant.age}
          </div>

          <div className="text-2xl font-medium text-gray-700 mb-8 bg-white/50 backdrop-blur-sm rounded-full px-6 py-2 inline-block">
            Dành tặng: {mockBirthdayData.invitee.name}
          </div>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            {mockBirthdayData.invitation.message}
          </p>
          
          <div className="flex justify-center space-x-4">
            <Button 
              onClick={() => scrollToSection('details')}
              className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-8 py-3 rounded-full transform hover:scale-105 transition-all duration-300"
            >
              Xem chi tiết
            </Button>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section id="details" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Chi tiết bữa tiệc
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="transform hover:scale-105 transition-all duration-300 bg-white/70 backdrop-blur-sm border-purple-200">
              <CardContent className="p-8 text-center">
                <Calendar className="mx-auto text-purple-500 mb-4" size={48} />
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Ngày sinh nhật</h3>
                <p className="text-xl text-gray-600 mb-2">{mockBirthdayData.event.date}</p>
                <p className="text-lg text-gray-500">{mockBirthdayData.event.day}</p>
              </CardContent>
            </Card>
            
            <Card className="transform hover:scale-105 transition-all duration-300 bg-white/70 backdrop-blur-sm border-purple-200">
              <CardContent className="p-8 text-center">
                <Clock className="mx-auto text-indigo-500 mb-4" size={48} />
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Thời gian</h3>
                <p className="text-xl text-gray-600 mb-2">{mockBirthdayData.event.time}</p>
                <p className="text-lg text-gray-500">Chiều & Tối</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="py-20 px-4 bg-white/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Lịch trình trong ngày
          </h2>
          
          <div className="space-y-8">
            {mockBirthdayData.schedule.map((item, index) => (
              <div 
                key={index}
                className={`flex items-center space-x-6 transform transition-all duration-500 ${
                  isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full flex items-center justify-center">
                  <Clock className="text-white" size={24} />
                </div>
                <Card className="flex-grow bg-white/70 backdrop-blur-sm border-purple-200">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.activity}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-medium text-purple-600">{item.time}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Thông tin chuyến đi
          </h2>
          
          <Card className="bg-white/70 backdrop-blur-sm border-purple-200 overflow-hidden">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <MapPin className="text-purple-500 mb-4" size={48} />
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                    {mockBirthdayData.venue.name}
                  </h3>
                  <p className="text-lg text-gray-600 mb-4">
                    {mockBirthdayData.venue.address}
                  </p>
                  <p className="text-gray-500 mb-6">
                    {mockBirthdayData.venue.description}
                  </p>
                  <Button 
                    onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(mockBirthdayData.venue.googleMapsQuery)}`, '_blank')}
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white px-6 py-2 rounded-full transform hover:scale-105 transition-all duration-300"
                  >
                    Xem bản đồ
                  </Button>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-lg p-8 text-center">
                  <Users className="mx-auto text-purple-500 mb-4" size={48} />
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Số người tham gia</h4>
                  <p className="text-lg text-gray-600">{mockBirthdayData.venue.capacity} người</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Thank You / Invitation */}
      <section id="thanks" className="py-20 px-4 bg-gradient-to-br from-indigo-100 to-purple-100">
        <div className="max-w-4xl mx-auto text-center">
          <Gift className="mx-auto text-purple-500 mb-8 animate-bounce" size={64} />
          <h2 className="text-4xl font-bold text-gray-800 mb-8">
            Lời mời chân thành
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {mockBirthdayData.thankYou.message}
          </p>
          <div className="flex justify-center">
            <Card className="bg-white/70 backdrop-blur-sm border-purple-200 p-8">
              <p className="text-lg font-medium text-gray-800 mb-2">
                Với tình cảm,
              </p>
              <p className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
                {mockBirthdayData.celebrant.name}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                💜 Gửi tặng {mockBirthdayData.invitee.shortName} thân yêu
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Floating Confetti Animation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            <div className={`w-3 h-3 rounded-full ${
              i % 4 === 0 ? 'bg-purple-300/40' :
              i % 4 === 1 ? 'bg-indigo-300/40' :
              i % 4 === 2 ? 'bg-violet-300/40' : 'bg-purple-400/40'
            }`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BirthdayInvitation;