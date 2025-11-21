import { ClientStatus } from './types';

export const translations = {
  es: {
    appTitle: "Controlador Bot WhatsApp",
    status: {
      [ClientStatus.INITIALIZING]: { text: "Inicializando Cliente...", subtext: "Iniciando..." },
      [ClientStatus.QR_READY]: { text: "Escanear Código QR", subtext: "Esperando escaneo" },
      [ClientStatus.AUTHENTICATING]: { text: "Autenticando...", subtext: "Verificando..." },
      [ClientStatus.READY]: { text: "Cliente Listo", subtext: "Sesión Activa" },
      [ClientStatus.DISCONNECTED]: { text: "Desconectado", subtext: "Sin conexión" }
    },
    logs: {
      title: "Salida del Sistema",
      clear: "Limpiar",
      empty: "No hay registros... esperando actividad.",
      initializing: "Inicializando cliente whatsapp-web.js...",
      browserLaunched: "Navegador iniciado (headless: true)",
      qrReceived: "Código QR recibido del servidor",
      waitingScan: "Esperando escaneo del dispositivo...",
      qrScanned: "Código QR escaneado. Autenticando...",
      clientReady: "¡El cliente está listo!",
      wwebjsInit: "WWebJS v1.23.0 inicializado",
      restarting: "Reiniciando sesión del cliente...",
      newQr: "Nuevo código QR generado",
      errorEmpty: "No se puede enviar mensaje vacío o falta el número",
      sending: "Enviando mensaje a",
      sent: "Mensaje enviado exitosamente a",
      enhancing: "Solicitando mejora de IA para el mensaje...",
      enhanced: "Mensaje mejorado por Gemini AI"
    },
    ui: {
      simulateScan: "Simular Escaneo",
      connected: "Conectado",
      disconnect: "Desconectar y Reiniciar Sesión",
      openWaInstructions: "Abre WhatsApp en tu teléfono > Menú > Dispositivos vinculados > Vincular un dispositivo",
      noteTitle: "Nota:",
      noteBody: "Este es un panel de simulación. Para usar whatsapp-web.js en producción, esta interfaz debe conectarse a un backend Node.js ejecutando Puppeteer.",
      composerTitle: "Redactar Mensaje",
      phoneLabel: "Número de Teléfono",
      messageLabel: "Mensaje",
      aiPolish: "Mejorar con IA",
      enhancingButton: "Mejorando...",
      sendButton: "Enviar Mensaje",
      openRealWa: "Abrir en WhatsApp Real",
      language: "Idioma"
    }
  },
  en: {
    appTitle: "WhatsApp Bot Controller",
    status: {
      [ClientStatus.INITIALIZING]: { text: "Initializing Client...", subtext: "Starting up..." },
      [ClientStatus.QR_READY]: { text: "Scan QR Code", subtext: "Waiting for scan" },
      [ClientStatus.AUTHENTICATING]: { text: "Authenticating...", subtext: "Verifying..." },
      [ClientStatus.READY]: { text: "Client Ready", subtext: "Session Active" },
      [ClientStatus.DISCONNECTED]: { text: "Disconnected", subtext: "No connection" }
    },
    logs: {
      title: "System Output",
      clear: "Clear Logs",
      empty: "No logs available... waiting for activity.",
      initializing: "Initializing whatsapp-web.js client...",
      browserLaunched: "Browser launched (headless: true)",
      qrReceived: "QR Code received from server",
      waitingScan: "Waiting for device scan...",
      qrScanned: "QR Code scanned. Authenticating...",
      clientReady: "Client is ready!",
      wwebjsInit: "WWebJS v1.23.0 initialized",
      restarting: "Restarting client session...",
      newQr: "New QR Code generated",
      errorEmpty: "Cannot send empty message or number missing",
      sending: "Sending message to",
      sent: "Message sent successfully to",
      enhancing: "Requesting AI enhancement for message...",
      enhanced: "Message enhanced by Gemini AI"
    },
    ui: {
      simulateScan: "Simulate Scan",
      connected: "Connected",
      disconnect: "Disconnect & Restart Session",
      openWaInstructions: "Open WhatsApp on your phone > Menu > Linked Devices > Link a Device",
      noteTitle: "Note:",
      noteBody: "This is a simulation dashboard. To use whatsapp-web.js in production, this UI must connect to a Node.js backend running the Puppeteer instance.",
      composerTitle: "Message Composer",
      phoneLabel: "Phone Number",
      messageLabel: "Message",
      aiPolish: "AI Polish",
      enhancingButton: "Enhancing...",
      sendButton: "Send Message",
      openRealWa: "Open in Real WhatsApp Web",
      language: "Language"
    }
  }
};
