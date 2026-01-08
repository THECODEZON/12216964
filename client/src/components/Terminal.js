import React, { useEffect, useRef } from 'react';
import { Terminal as XTerminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import io from 'socket.io-client';
import { useSelector } from 'react-redux';

// Ensure socket is only created once or managed properly
let socket;

const TerminalComponent = () => {
  const terminalRef = useRef(null);
  // eslint-disable-next-line no-unused-vars
  const activeFile = useSelector((state) => state.project.activeFile);

  useEffect(() => {
    socket = io('http://localhost:5000');

    const term = new XTerminal({
      theme: {
        background: '#1e1e1e',
        foreground: '#cccccc',
        cursor: '#ffffff',
      },
      fontFamily: 'Menlo, Monaco, "Courier New", monospace',
      fontSize: 14,
      rows: 12,
      cursorBlink: true,
    });
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);

    if (terminalRef.current) {
        term.open(terminalRef.current);
        fitAddon.fit();
    }

    // Initial banner
    term.write('Welcome to Web IDE Terminal\r\n$ ');

    term.onData(data => {
        socket.emit('terminal:input', data);
    });

    socket.on('terminal:output', (data) => {
        term.write(data);
    });

    // Handle resize
    const handleResize = () => fitAddon.fit();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      term.dispose();
      socket.disconnect();
    };
  }, []);

  return (
    <div className="h-full flex flex-col">
        <div ref={terminalRef} className="flex-1 overflow-hidden" />
    </div>
  );
};

export default TerminalComponent;
