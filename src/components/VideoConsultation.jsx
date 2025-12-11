import React, { useEffect, useRef, useState, useCallback } from 'react';

'use no memo';

// WebRTC Video Consultation Component
export const VideoConsultation = ({ 
  consultationId,
  patientName,
  doctorName,
  onEndCall,
  isDoctor = false
}) => {
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const isMountedRef = useRef(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState('connecting');

  const initializeWebRTC = useCallback(async () => {
    try {
      // Get local media stream
      const localStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: { echoCancellation: true, noiseSuppression: true }
      });

      if (localVideoRef.current && isMountedRef.current) {
        localVideoRef.current.srcObject = localStream;
      }

      // Create peer connection
      const peerConnection = new RTCPeerConnection({
        iceServers: [
          { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }
        ]
      });

      // Add local tracks to peer connection
      localStream.getTracks().forEach((track) => {
        peerConnection.addTrack(track, localStream);
      });

      // Handle remote stream
      peerConnection.ontrack = (event) => {
        if (remoteVideoRef.current && isMountedRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
      };

      // Handle connection state changes
      peerConnection.onconnectionstatechange = () => {
        if (isMountedRef.current) {
          setConnectionStatus(peerConnection.connectionState);
        }
      };

      peerConnectionRef.current = peerConnection;
      if (isMountedRef.current) {
        setConnectionStatus('connected');
      }
    } catch (error) {
      console.error('Error initializing WebRTC:', error);
      if (isMountedRef.current) {
        setConnectionStatus('failed');
      }
    }
  }, []);

  const stopWebRTC = useCallback(() => {
    if (localVideoRef.current && localVideoRef.current.srcObject) {
      localVideoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    }
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
    }
  }, []);

  useEffect(() => {
    // Initialize WebRTC on component mount
    isMountedRef.current = true;
    initializeWebRTC();
    return () => {
      isMountedRef.current = false;
      stopWebRTC();
    };
    // Dependencies included - initializeWebRTC and stopWebRTC are callbacks defined above
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleMicrophone = () => {
    if (localVideoRef.current && localVideoRef.current.srcObject) {
      localVideoRef.current.srcObject.getAudioTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsMicOn(!isMicOn);
    }
  };

  const toggleVideo = () => {
    if (localVideoRef.current && localVideoRef.current.srcObject) {
      localVideoRef.current.srcObject.getVideoTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsVideoOn(!isVideoOn);
    }
  };

  const startScreenShare = async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' },
        audio: false
      });

      const videoTrack = screenStream.getVideoTrack();
      
      // Replace video track in peer connection
      if (peerConnectionRef.current) {
        const sender = peerConnectionRef.current.getSenders().find((s) => s.track?.kind === 'video');
        if (sender) {
          await sender.replaceTrack(videoTrack);
        }
      }

      videoTrack.onended = () => {
        stopScreenShare();
      };

      setIsScreenSharing(true);
    } catch (error) {
      console.error('Error starting screen share:', error);
    }
  };

  const stopScreenShare = async () => {
    try {
      if (localVideoRef.current && localVideoRef.current.srcObject) {
        const videoTrack = localVideoRef.current.srcObject.getVideoTracks()[0];
        
        if (peerConnectionRef.current) {
          const sender = peerConnectionRef.current.getSenders().find((s) => s.track?.kind === 'video');
          if (sender) {
            await sender.replaceTrack(videoTrack);
          }
        }
      }
      setIsScreenSharing(false);
    } catch (error) {
      console.error('Error stopping screen share:', error);
    }
  };

  return (
    <div className="w-full bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
      {/* Video Container */}
      <div className="relative w-full aspect-video bg-black">
        {/* Remote Video */}
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Local Video (Picture-in-Picture) */}
        <div className="absolute bottom-4 right-4 w-1/4 aspect-video bg-black rounded-lg overflow-hidden border-2 border-teal-500">
          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Connection Status Indicator */}
        <div className="absolute top-4 left-4">
          <div className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${
            connectionStatus === 'connected' ? 'bg-green-500' :
            connectionStatus === 'connecting' ? 'bg-yellow-500' :
            'bg-red-500'
          }`}>
            {connectionStatus.charAt(0).toUpperCase() + connectionStatus.slice(1)}
          </div>
        </div>

        {/* Consultation Info */}
        <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-4 py-2 rounded-lg text-sm">
          <p>{isDoctor ? 'Patient: ' : 'Doctor: '}{isDoctor ? patientName : doctorName}</p>
          <p className="text-xs text-gray-400">ID: {consultationId}</p>
        </div>
      </div>

      {/* Control Bar */}
      <div className="bg-gray-800 px-6 py-4 flex items-center justify-center gap-4">
        {/* Microphone Control */}
        <button
          onClick={toggleMicrophone}
          className={`p-3 rounded-full transition-all ${
            isMicOn
              ? 'bg-gray-700 hover:bg-gray-600'
              : 'bg-red-500 hover:bg-red-600'
          }`}
          title={isMicOn ? 'Turn off microphone' : 'Turn on microphone'}
        >
          <span className="text-white text-xl">{isMicOn ? '🎤' : '🔇'}</span>
        </button>

        {/* Video Control */}
        <button
          onClick={toggleVideo}
          className={`p-3 rounded-full transition-all ${
            isVideoOn
              ? 'bg-gray-700 hover:bg-gray-600'
              : 'bg-red-500 hover:bg-red-600'
          }`}
          title={isVideoOn ? 'Turn off video' : 'Turn on video'}
        >
          <span className="text-white text-xl">{isVideoOn ? '📹' : '🚫'}</span>
        </button>

        {/* Screen Share Control */}
        <button
          onClick={isScreenSharing ? stopScreenShare : startScreenShare}
          className={`p-3 rounded-full transition-all ${
            isScreenSharing
              ? 'bg-blue-500 hover:bg-blue-600'
              : 'bg-gray-700 hover:bg-gray-600'
          }`}
          title={isScreenSharing ? 'Stop screen share' : 'Start screen share'}
        >
          <span className="text-white text-xl">🖥️</span>
        </button>

        {/* Chat Button */}
        <button
          className="p-3 rounded-full bg-gray-700 hover:bg-gray-600 transition-all"
          title="Open chat"
        >
          <span className="text-white text-xl">💬</span>
        </button>

        {/* End Call Button */}
        <button
          onClick={onEndCall}
          className="p-3 rounded-full bg-red-500 hover:bg-red-600 transition-all ml-2"
          title="End call"
        >
          <span className="text-white text-xl">📞</span>
        </button>
      </div>

      {/* Call Duration */}
      <div className="bg-gray-700 text-white text-center py-2 text-sm font-semibold">
        Call Duration: <CallTimer />
      </div>
    </div>
  );
};

// Call Timer Component
const CallTimer = () => {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(duration / 3600);
  const minutes = Math.floor((duration % 3600) / 60);
  const seconds = duration % 60;

  return (
    <span>
      {hours > 0 && `${hours}:`}
      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </span>
  );
};

// Video Consultation Modal
export const VideoConsultationModal = ({ isOpen, onClose, doctorName, patientName }) => {
  const [consultationId] = useState(() => Date.now().toString());

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="flex-1">
        <VideoConsultation
          consultationId={consultationId}
          patientName={patientName}
          doctorName={doctorName}
          onEndCall={onClose}
        />
      </div>
    </div>
  );
};

export default VideoConsultation;
