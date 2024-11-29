class WebSocketService {
    constructor() {
      this.socket = null;
      this.listeners = {};
    }
  
    connect(url) {
        if (!this.socket || this.socket.readyState === WebSocket.CLOSED) {
            this.socket = new WebSocket(url);
    
            this.socket.onopen = () => {
                console.log("WebSocket connected");
            };
    
            this.socket.onerror = (error) => {
                console.error("WebSocket error:", error);
            };
    
            this.socket.onmessage = (event) => {
                try {
                    const { type, payload } = JSON.parse(event.data);
                    if (this.listeners[type]) {
                        this.listeners[type].forEach((callback) => callback(payload));
                    }
                } catch (error) {
                    console.error("Error parsing WebSocket message:", error);
                }
            };
    
            this.socket.onclose = (event) => {
                console.log("WebSocket closed", event);
                // Intentar reconectar si la conexión se cierra inesperadamente
                if (!event.wasClean) {
                    console.log("Intentando reconectar...");
                    setTimeout(() => this.connect(url), 1000); // Intentar reconectar después de 1 segundo
                }
            };
        }
    }
    
      
  
    send(type, payload) {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(JSON.stringify({ type, payload }));
      }
    }
  
    addListener(type, callback) {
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
  