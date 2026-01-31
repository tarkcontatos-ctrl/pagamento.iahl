
import React, { useState } from 'react';
import OrderSummary from './components/OrderSummary';
import PaymentForm from './components/PaymentForm';
import GeminiAssistant from './components/GeminiAssistant';
import { MOCK_ORDER } from './constants';

const App: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePaymentSuccess = () => {
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 border-4 border-green-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-black text-slate-800 mb-2">Pagamento Confirmado!</h1>
        <p className="text-slate-500 max-w-md mb-8">
          Sua transação foi processada com sucesso. Você receberá a confirmação do pedido e detalhes do envio no seu e-mail.
        </p>
        <div className="bg-slate-50 p-6 rounded-2xl w-full max-w-sm mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-500">Número do Pedido:</span>
            <span className="font-bold text-slate-800">#BP-8829-XQ</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Data:</span>
            <span className="font-bold text-slate-800">22 de Maio, 2024</span>
          </div>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200"
        >
          Voltar para a Loja
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-blue-50 py-4 mb-8">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-2xl font-black text-slate-800 tracking-tight">Blue<span className="text-blue-600">Pay</span></span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline text-xs font-bold text-slate-400 uppercase tracking-widest">Checkout Seguro</span>
            <div className="flex space-x-1">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className={`h-1.5 w-8 rounded-full ${i === 1 ? 'bg-blue-600' : 'bg-blue-100'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6">
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-2">Finalizar Compra</h1>
          <p className="text-slate-500 font-medium">Complete as informações abaixo para realizar seu pedido.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">1</div>
                <h2 className="text-xl font-bold text-slate-800">Método de Pagamento</h2>
              </div>
              <PaymentForm onSuccess={handlePaymentSuccess} />
            </section>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-blue-50">
               <div className="flex items-center space-x-3 mb-6">
                <div className="w-8 h-8 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center font-bold text-sm">2</div>
                <h2 className="text-xl font-bold text-slate-400">Endereço de Entrega</h2>
                <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Preenchido</span>
              </div>
              <div className="flex items-start justify-between p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-700">Av. Paulista, 1000 - Apto 502</p>
                  <p className="text-xs text-slate-500">Bela Vista, São Paulo - SP, 01310-100</p>
                </div>
                <button className="text-blue-600 text-xs font-bold hover:underline">Alterar</button>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-1 space-y-6">
            <div className="sticky top-6">
              <OrderSummary order={MOCK_ORDER} />
              
              <div className="mt-6 flex items-center justify-center space-x-2 text-slate-400 text-xs uppercase tracking-widest font-bold">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Criptografia SSL de 256 bits</span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* AI Assistant Button & Chat */}
      <GeminiAssistant />

      {/* Footer */}
      <footer className="mt-20 py-10 border-t border-blue-50 text-center">
        <p className="text-slate-400 text-xs font-medium">
          &copy; 2024 BluePay Checkout. Todos os direitos reservados. 
          <span className="mx-2">|</span>
          <a href="#" className="hover:text-blue-600">Políticas de Privacidade</a>
          <span className="mx-2">|</span>
          <a href="#" className="hover:text-blue-600">Termos de Uso</a>
        </p>
      </footer>
    </div>
  );
};

export default App;
