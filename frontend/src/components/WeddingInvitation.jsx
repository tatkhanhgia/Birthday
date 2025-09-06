import React, { useState, useEffect } from 'react';
import { Heart, MapPin, Calendar, Clock, Users, Gift } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { mockWeddingData } from '../data/mock';

const WeddingInvitation = () => {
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
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-purple-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-200">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex justify-center space-x-8">
            {[
              { id: 'hero', label: 'Trang chủ', icon: Heart },
              { id: 'details', label: 'Chi tiết', icon: Calendar },
              { id: 'schedule', label: 'Lịch trình', icon: Clock },
              { id: 'location', label: 'Địa điểm', icon: MapPin },
              { id: 'thanks', label: 'Cảm ơn', icon: Gift }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  activeSection === id 
                    ? 'bg-rose-200 text-rose-800' 
                    : 'hover:bg-rose-100 text-rose-600'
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
            <Heart className="mx-auto text-rose-400 animate-pulse" size={48} />
          </div>
          
          <h1 className="text-6xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent mb-4">
            {mockWeddingData.bride.name}
          </h1>
          <div className="text-4xl text-rose-300 mb-4 animate-bounce">
            &
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-8">
            {mockWeddingData.groom.name}
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            {mockWeddingData.invitation.message}
          </p>
          
          <div className="flex justify-center space-x-4">
            <Button 
              onClick={() => scrollToSection('details')}
              className="bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white px-8 py-3 rounded-full transform hover:scale-105 transition-all duration-300"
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
            Chi tiết sự kiện
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="transform hover:scale-105 transition-all duration-300 bg-white/70 backdrop-blur-sm border-rose-200">
              <CardContent className="p-8 text-center">
                <Calendar className="mx-auto text-rose-400 mb-4" size={48} />
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Ngày cưới</h3>
                <p className="text-xl text-gray-600 mb-2">{mockWeddingData.event.date}</p>
                <p className="text-lg text-gray-500">{mockWeddingData.event.day}</p>
              </CardContent>
            </Card>
            
            <Card className="transform hover:scale-105 transition-all duration-300 bg-white/70 backdrop-blur-sm border-rose-200">
              <CardContent className="p-8 text-center">
                <Clock className="mx-auto text-purple-400 mb-4" size={48} />
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Thời gian</h3>
                <p className="text-xl text-gray-600 mb-2">{mockWeddingData.event.time}</p>
                <p className="text-lg text-gray-500">Sáng</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="py-20 px-4 bg-white/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Lịch trình
          </h2>
          
          <div className="space-y-8">
            {mockWeddingData.schedule.map((item, index) => (
              <div 
                key={index}
                className={`flex items-center space-x-6 transform transition-all duration-500 ${
                  isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full flex items-center justify-center">
                  <Clock className="text-white" size={24} />
                </div>
                <Card className="flex-grow bg-white/70 backdrop-blur-sm border-rose-200">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.activity}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-medium text-rose-600">{item.time}</p>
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
            Địa điểm tổ chức
          </h2>
          
          <Card className="bg-white/70 backdrop-blur-sm border-rose-200 overflow-hidden">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <MapPin className="text-rose-400 mb-4" size={48} />
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                    {mockWeddingData.venue.name}
                  </h3>
                  <p className="text-lg text-gray-600 mb-4">
                    {mockWeddingData.venue.address}
                  </p>
                  <p className="text-gray-500 mb-6">
                    {mockWeddingData.venue.description}
                  </p>
                  <Button className="bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-2 rounded-full">
                    Xem bản đồ
                  </Button>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-8 text-center">
                  <Users className="mx-auto text-purple-400 mb-4" size={48} />
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Sức chứa</h4>
                  <p className="text-lg text-gray-600">150 khách mời</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Thank You */}
      <section id="thanks" className="py-20 px-4 bg-gradient-to-br from-purple-100 to-pink-100">
        <div className="max-w-4xl mx-auto text-center">
          <Gift className="mx-auto text-purple-400 mb-8 animate-bounce" size={64} />
          <h2 className="text-4xl font-bold text-gray-800 mb-8">
            Lời cảm ơn
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {mockWeddingData.thankYou.message}
          </p>
          <div className="flex justify-center">
            <Card className="bg-white/70 backdrop-blur-sm border-purple-200 p-8">
              <p className="text-lg font-medium text-gray-800 mb-2">
                Với tình yêu thương,
              </p>
              <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {mockWeddingData.bride.name} & {mockWeddingData.groom.name}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Floating Hearts Animation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-rose-300/20 animate-pulse"
            size={20 + Math.random() * 20}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default WeddingInvitation;