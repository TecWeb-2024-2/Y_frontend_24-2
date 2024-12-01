import { useNavigate } from 'react-router-dom';

class WebSocketService {
  constructor() {
      this.socket = null;
      this.listeners = {};
      this.reconnectAttempts = 0;
  }

  connect(url) {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
          console.log("WebSocket already connected.");
          return;
      }

      this.socket = new WebSocket(url);

      this.socket.onopen = () => {
          console.log("WebSocket connected");
          this.reconnectAttempts = 0; // Reset reconnection attempts
      };

      this.socket.onerror = (error) => {
          console.error("WebSocket error:", error);
      };

      this.socket.onmessage = (event) => {
          try {
              console.log('Message received (Raw data):', event.data);
              const { type, payload } = JSON.parse(event.data);
              console.log('Message received:', type, payload);
              if (this.listeners[type]) {
                  this.listeners[type].forEach((callback) => callback(payload));
              }

              if (type === 'startgame_ack') {
                // Primero, intentamos parsear el JSON para ver qué contiene
                const parsedData = JSON.parse(event.data);
                console.log('Parsed message data:', parsedData);

                // Ahora intentamos desestructurar con cuidado
                const { type, message, gameId, initiator } = parsedData;
                
                // Verificamos si las propiedades existen
                console.log('type:', type);
                console.log('message:', message);
                console.log('gameId:', gameId);
                console.log('initiator:', initiator);

                if (gameId) {
                    window.location.href = `/games/${gameId}`;
                }

              }

          } catch (error) {
              console.error("Error parsing WebSocket message:", error);
          }
      };

      this.socket.onclose = (event) => {
          console.log("WebSocket closed", event);
          if (!event.wasClean && this.reconnectAttempts < 5) {
              console.log("Reconnecting in 1 second...");
              setTimeout(() => this.connect(url), 1000);
              this.reconnectAttempts += 1; // Limit reconnect attempts to avoid infinite loops
          }
      };
  }

  send(type, payload) {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
          this.socket.send(JSON.stringify({ type, payload }));
      } else {
          console.error("WebSocket is not open. Message not sent.");
      }
  }

  addListener(type, callback) {
    console.log('Adding listener for type:', type);
      if (!this.listeners[type]) {
          this.listeners[type] = [];
      }
      this.listeners[type].push(callback);
  }

  removeListener(type, callback) {
      if (this.listeners[type]) {
          this.listeners[type] = this.listeners[type].filter((cb) => cb !== callback);
      }
  }

  disconnect() {
      if (this.socket) {
          this.socket.close();
          this.socket = null;
      }
  }
}

const webSocketService = new WebSocketService();
export default webSocketService;
