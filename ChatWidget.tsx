import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const quickReplies = [
  'What sizes do you have?',
  'How long is shipping?',
  'Is it safe for cats?',
  'What is your return policy?'
];

const botResponses: Record<string, string> = {
  'What sizes do you have?': 'Our grooming glove has a universal stretch fit that accommodates most adult hand sizes from small to large.',
  'How long is shipping?': 'We ship nationwide in South Africa! Most orders arrive within 3-5 business days. You can track your order once it ships.',
  'Is it safe for cats?': 'Absolutely! The gentle texture mimics petting, and most cats actually enjoy it. It is much less stressful than traditional brushes.',
  'What is your return policy?': 'We offer a 30-day satisfaction guarantee. If you are not happy, we will refund or exchange—no questions asked!'
};

const defaultResponse = 'Thanks for reaching out! One of our team members will get back to you shortly. In the meantime, feel free to check our FAQ section or browse our bundles!';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hi there! 👋 How can we help you today?',
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: text,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: botResponses[text] || defaultResponse,
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-widget">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="chat-button"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-0 right-0 w-[360px] max-w-[90vw] bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-[#2B1E1A] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D95A45] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">PetGlove Pro Support</p>
                <p className="text-xs text-white/70">We typically reply in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-[320px] overflow-y-auto p-4 bg-[#F6F3EE]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-2 mb-4 ${
                  message.isUser ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.isUser ? 'bg-[#D95A45]' : 'bg-[#2B1E1A]'
                  }`}
                >
                  {message.isUser ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <MessageCircle className="w-4 h-4 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] p-3 rounded-2xl text-sm ${
                    message.isUser
                      ? 'bg-[#D95A45] text-white rounded-br-none'
                      : 'bg-white text-[#2B1E1A] rounded-bl-none shadow-sm'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />

            {/* Quick Replies */}
            {messages.length < 3 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleSend(reply)}
                    className="px-3 py-2 bg-white border border-[#E5E0D8] rounded-full text-xs text-[#2B1E1A] hover:border-[#D95A45] hover:text-[#D95A45] transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-[#E5E0D8]">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-[#F6F3EE] rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#D95A45]/20"
              />
              <button
                onClick={() => handleSend()}
                disabled={!inputValue.trim()}
                className="w-10 h-10 rounded-full bg-[#D95A45] text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#C44A35] transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}