import React from 'react';
import { Card, Container, Badge } from 'react-bootstrap';
import Image from './Image';
import Name from './Name';
import Price from './Price';
import Description from './Description';

const firstName = "moueyn";

function App() {
  return (
    <div 
      style={{
        background: 'linear-gradient(135deg,rgb(233, 233, 233) 0%, #764ba2 100%)',
        minHeight: '100vh',
        padding: '2rem 0'
      }}
    >
      <Container className="d-flex flex-column align-items-center">
        {/* Animated floating card */}
        <Card 
          style={{ 
            width: '22rem',
            borderRadius: '20px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            background: 'rgba(255,255,255,0.95)',
            border: 'none',
            animation: 'float 3s ease-in-out infinite',
            transform: 'translateY(0px)'
          }}
          className="mb-4"
        >
          <div style={{ 
            background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
            borderRadius: '20px 20px 0 0',
            padding: '1rem',
            textAlign: 'center'
          }}>
            <Badge 
              bg="light" 
              text="dark" 
              style={{ 
                fontSize: '0.8rem',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontWeight: 'bold'
              }}
            >
              ✨ Featured Product ✨
            </Badge>
          </div>
          <Image />
          <Card.Body style={{ padding: '1.5rem' }}>
            <Name />
            <Description />
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginTop: '1rem',
              padding: '1rem',
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              borderRadius: '15px',
              color: 'white'
            }}>
              <Price />
              <Badge 
                bg="success" 
                style={{ 
                  fontSize: '0.9rem',
                  padding: '0.5rem 1rem',
                  borderRadius: '25px',
                  animation: 'pulse 2s infinite'
                }}
              >
                🔥 Hot Deal!
              </Badge>
            </div>
          </Card.Body>
        </Card>

        {/* Creative greeting section */}
        <div 
          style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '25px',
            padding: '2rem',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}
        >
          <h2 
            style={{
              background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4)',
              backgroundSize: '400% 400%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'gradientShift 3s ease infinite',
              fontSize: '2.5rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              textShadow: '0 0 30px rgba(255,255,255,0.5)'
            }}
          >
            Hello, {firstName || "there"}! 👋
          </h2>
          
          {firstName && (
            <div style={{ position: 'relative' }}>
              <img 
                src="https://picsum.photos/120/120?random=1" 
                alt="Greeting" 
                style={{ 
                  borderRadius: '50%',
                  border: '4px solid rgba(255,255,255,0.3)',
                  boxShadow: '0 0 20px rgba(255,107,107,0.5)',
                  animation: 'bounce 2s infinite',
                  width: '120px',
                  height: '120px',
                  objectFit: 'cover'
                }}
              />
              <div 
                style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '-10px',
                  background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                  borderRadius: '50%',
                  width: '30px',
                  height: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  animation: 'rotate 2s linear infinite'
                }}
              >
                ⭐
              </div>
            </div>
          )}
        </div>
      </Container>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;
