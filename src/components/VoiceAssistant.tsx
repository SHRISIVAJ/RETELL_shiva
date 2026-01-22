"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { RetellWebClient } from "retell-client-js-sdk";
import {
  X,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  MessageCircle,
  Send,
  Volume2,
  Calendar,
  HelpCircle,
  Clock,
  Building2,
} from "lucide-react";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: Date;
}

type CallStatus = "idle" | "connecting" | "connected" | "ended" | "error";

const quickActions = [
  { icon: Calendar, label: "Book Room", action: "I want to book a room" },
  { icon: Clock, label: "Check Availability", action: "Check room availability" },
  { icon: HelpCircle, label: "Get Help", action: "I need help with my booking" },
  { icon: Building2, label: "Room Info", action: "Tell me about your rooms" },
];

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "voice">("chat");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your Grand Stay Hotel AI Assistant. I can help you with:\n\n• Room bookings & reservations\n• Checking availability\n• Room information & pricing\n• Special requests\n• General inquiries\n\nHow can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [callStatus, setCallStatus] = useState<CallStatus>("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isListening, setIsListening] = useState(false);

  const retellClientRef = useRef<RetellWebClient | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Retell Web Client
  useEffect(() => {
    retellClientRef.current = new RetellWebClient();

    const client = retellClientRef.current;

    client.on("call_started", () => {
      console.log("Call started");
      setCallStatus("connected");
    });

    client.on("call_ended", () => {
      console.log("Call ended");
      setCallStatus("ended");
      setTimeout(() => setCallStatus("idle"), 2000);
    });

    client.on("agent_start_talking", () => {
      setIsListening(false);
    });

    client.on("agent_stop_talking", () => {
      setIsListening(true);
    });

    client.on("error", (error) => {
      console.error("Retell error:", error);
      setCallStatus("error");
      setTimeout(() => setCallStatus("idle"), 3000);
    });

    client.on("update", (update) => {
      // Handle transcript updates
      if (update.transcript) {
        console.log("Transcript:", update.transcript);
      }
    });

    return () => {
      if (client) {
        client.stopCall();
      }
    };
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startCall = useCallback(async () => {
    try {
      setCallStatus("connecting");

      // Get access token from our API
      const response = await fetch("/api/retell/create-web-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          metadata: {
            customer_name: "Website Visitor",
            source: "hotel_website",
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create web call");
      }

      const data = await response.json();

      if (!data.access_token) {
        throw new Error("No access token received");
      }

      // Start the call with Retell
      await retellClientRef.current?.startCall({
        accessToken: data.access_token,
      });
    } catch (error) {
      console.error("Failed to start call:", error);
      setCallStatus("error");
      setTimeout(() => setCallStatus("idle"), 3000);
    }
  }, []);

  const endCall = useCallback(() => {
    retellClientRef.current?.stopCall();
    setCallStatus("ended");
    setTimeout(() => setCallStatus("idle"), 2000);
  }, []);

  const toggleMute = useCallback(() => {
    if (retellClientRef.current) {
      if (isMuted) {
        retellClientRef.current.unmute();
      } else {
        retellClientRef.current.mute();
      }
      setIsMuted(!isMuted);
    }
  }, [isMuted]);

  const handleSendMessage = async (content: string = inputMessage) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    // Simulate AI response (in production, this would call your backend)
    setTimeout(() => {
      const responses: { [key: string]: string } = {
        book: "I'd be happy to help you book a room! To get started, could you please tell me:\n\n1. Your preferred check-in and check-out dates\n2. Number of guests\n3. Room type preference (Deluxe, Executive Suite, Family Room, or Presidential Suite)\n\nOr you can click the voice call button to speak with me directly!",
        availability:
          "I can check room availability for you. Please provide:\n\n• Your desired dates\n• Number of guests\n• Any room preferences\n\nOur rooms range from $199/night (Deluxe) to $599/night (Presidential Suite).",
        help: "I'm here to help! You can:\n\n• Ask me about room types and pricing\n• Request a booking\n• Get information about amenities\n• Ask about policies\n\nFor immediate assistance, try our voice call feature!",
        room: "We have 4 luxurious room types:\n\n🏨 **Deluxe Room** - $199/night\n35 sqm, King bed, City view\n\n🌟 **Executive Suite** - $349/night\n55 sqm, Living room, Ocean view, Jacuzzi\n\n👨‍👩‍👧‍👦 **Family Room** - $279/night\n45 sqm, 2 Queen beds, Play area\n\n👑 **Presidential Suite** - $599/night\n120 sqm, Private terrace, Butler service\n\nWhich one interests you?",
      };

      let response =
        "Thank you for your message! I can help you with room bookings, availability checks, and general inquiries. Would you like to book a room or learn more about our accommodations?";

      const lowerContent = content.toLowerCase();
      if (lowerContent.includes("book")) response = responses.book;
      else if (
        lowerContent.includes("availability") ||
        lowerContent.includes("available")
      )
        response = responses.availability;
      else if (lowerContent.includes("help")) response = responses.help;
      else if (lowerContent.includes("room") || lowerContent.includes("suite"))
        response = responses.room;

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  };

  const handleQuickAction = (action: string) => {
    handleSendMessage(action);
  };

  const getStatusColor = () => {
    switch (callStatus) {
      case "connected":
        return "bg-green-500";
      case "connecting":
        return "bg-yellow-500";
      case "error":
        return "bg-red-500";
      default:
        return "bg-gray-400";
    }
  };

  const getStatusText = () => {
    switch (callStatus) {
      case "connected":
        return "Connected";
      case "connecting":
        return "Connecting...";
      case "ended":
        return "Call Ended";
      case "error":
        return "Connection Error";
      default:
        return "Ready to Call";
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 flex items-center justify-center group ${
          isOpen ? "scale-0" : "scale-100"
        }`}
      >
        <div className="absolute inset-0 bg-blue-400 rounded-full animate-pulse-ring" />
        <MessageCircle className="w-7 h-7 text-white" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
      </button>

      {/* Widget Panel */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[380px] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
          isOpen
            ? "scale-100 opacity-100"
            : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold">Grand Stay AI Assistant</h3>
                <p className="text-xs text-blue-100">Powered by Retell AI</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("chat")}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${
                activeTab === "chat"
                  ? "bg-white text-blue-600"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <MessageCircle className="w-4 h-4 inline mr-2" />
              Chat
            </button>
            <button
              onClick={() => setActiveTab("voice")}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition ${
                activeTab === "voice"
                  ? "bg-white text-blue-600"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              <Phone className="w-4 h-4 inline mr-2" />
              Voice Call
            </button>
          </div>
        </div>

        {/* Chat Tab */}
        {activeTab === "chat" && (
          <>
            {/* Messages */}
            <div className="h-[320px] overflow-y-auto p-4 bg-gray-50">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`mb-4 flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-blue-600 text-white rounded-br-md"
                        : "bg-white shadow-sm border rounded-bl-md"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.role === "user"
                          ? "text-blue-200"
                          : "text-gray-400"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 border-t bg-white">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickAction(action.action)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 rounded-full text-xs font-medium whitespace-nowrap transition"
                  >
                    <action.icon className="w-3.5 h-3.5" />
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputMessage.trim()}
                  className="p-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Voice Tab */}
        {activeTab === "voice" && (
          <div className="h-[400px] flex flex-col items-center justify-center p-6 bg-gradient-to-b from-gray-50 to-gray-100">
            {/* Status */}
            <div className="flex items-center gap-2 mb-8">
              <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor()}`} />
              <span className="text-sm font-medium text-gray-600">
                {getStatusText()}
              </span>
            </div>

            {/* Voice Visualization */}
            <div className="relative mb-8">
              {callStatus === "connected" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-1 bg-blue-500 rounded-full voice-wave-bar ${
                          isListening ? "" : "!h-2"
                        }`}
                        style={{
                          animationPlayState: isListening ? "running" : "paused",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div
                className={`w-32 h-32 rounded-full flex items-center justify-center ${
                  callStatus === "connected"
                    ? "bg-blue-100"
                    : callStatus === "connecting"
                    ? "bg-yellow-100"
                    : "bg-gray-200"
                }`}
              >
                {callStatus === "connected" ? (
                  <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center">
                    {isListening ? (
                      <Mic className="w-10 h-10 text-white" />
                    ) : (
                      <Volume2 className="w-10 h-10 text-white" />
                    )}
                  </div>
                ) : callStatus === "connecting" ? (
                  <div className="w-24 h-24 rounded-full bg-yellow-500 flex items-center justify-center animate-pulse">
                    <Phone className="w-10 h-10 text-white" />
                  </div>
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center">
                    <Phone className="w-10 h-10 text-gray-500" />
                  </div>
                )}
              </div>
            </div>

            {/* Call Info */}
            {callStatus === "connected" && (
              <p className="text-sm text-gray-500 mb-6 text-center">
                {isListening
                  ? "Listening to you..."
                  : "AI Assistant is speaking..."}
              </p>
            )}

            {callStatus === "idle" && (
              <p className="text-sm text-gray-500 mb-6 text-center max-w-[250px]">
                Start a voice call to speak directly with our AI assistant for
                instant help with bookings
              </p>
            )}

            {/* Controls */}
            <div className="flex items-center gap-4">
              {callStatus === "connected" && (
                <button
                  onClick={toggleMute}
                  className={`p-4 rounded-full transition ${
                    isMuted
                      ? "bg-red-100 text-red-600"
                      : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                  }`}
                >
                  {isMuted ? (
                    <MicOff className="w-6 h-6" />
                  ) : (
                    <Mic className="w-6 h-6" />
                  )}
                </button>
              )}

              {callStatus === "idle" || callStatus === "ended" ? (
                <button
                  onClick={startCall}
                  className="px-8 py-4 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition flex items-center gap-2 shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  Start Voice Call
                </button>
              ) : callStatus === "connecting" ? (
                <button
                  disabled
                  className="px-8 py-4 bg-yellow-500 text-white rounded-full font-semibold flex items-center gap-2 shadow-lg cursor-not-allowed"
                >
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Connecting...
                </button>
              ) : (
                <button
                  onClick={endCall}
                  className="px-8 py-4 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition flex items-center gap-2 shadow-lg"
                >
                  <PhoneOff className="w-5 h-5" />
                  End Call
                </button>
              )}

              {callStatus === "connected" && (
                <button
                  onClick={() => setVolume(volume === 0 ? 1 : 0)}
                  className={`p-4 rounded-full transition ${
                    volume === 0
                      ? "bg-red-100 text-red-600"
                      : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                  }`}
                >
                  <Volume2 className="w-6 h-6" />
                </button>
              )}
            </div>

            {callStatus === "error" && (
              <p className="text-red-500 text-sm mt-4">
                Connection failed. Please try again.
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}
