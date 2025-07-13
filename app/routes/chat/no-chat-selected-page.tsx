import { MessageCircle } from 'lucide-react';

const NoChatSelectedPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <MessageCircle size={56} color="#888" style={{ marginBottom: 16 }} />
      <h2 style={{ margin: 0, fontWeight: 600 }}>Chat no seleccionado</h2>
      <p style={{ marginTop: 8, color: '#666' }}>Selecciona chat para iniciar una conversacion</p>
    </div>
  );
}

export default NoChatSelectedPage