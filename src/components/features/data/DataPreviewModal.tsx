'use client';

import React, { useEffect, useRef } from 'react';
import { X, Download, Clock, Database, RefreshCw, FileText } from 'lucide-react';
import { cn } from '@/lib/cn';
import Button from '@/components/ui/Button';

interface DataPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  metadata: {
    format: string;
    updateFrequency: string;
    lastUpdated: string;
    recordCount: number;
  };
  sampleData: Record<string, string | number>[];
}

export default function DataPreviewModal({
  isOpen,
  onClose,
  title,
  metadata,
  sampleData,
}: DataPreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  // Track the element that had focus before the modal opened so we can
  // restore it when the modal closes.
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Prevent body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Focus management: move focus to the close button when the modal opens,
  // and restore focus to the triggering element when it closes.
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      closeButtonRef.current?.focus();
    } else {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const columns = sampleData.length > 0 ? Object.keys(sampleData[0]) : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-title"
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 id="preview-title" className="text-lg font-semibold text-slate-900">
            {title}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5 text-slate-500" />
          </button>
        </div>

        {/* Metadata */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-slate-400" />
            <div>
              <p className="text-[11px] text-slate-400 uppercase">Format</p>
              <p className="text-sm font-medium text-slate-700">{metadata.format}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4 text-slate-400" />
            <div>
              <p className="text-[11px] text-slate-400 uppercase">Frequency</p>
              <p className="text-sm font-medium text-slate-700">{metadata.updateFrequency}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-slate-400" />
            <div>
              <p className="text-[11px] text-slate-400 uppercase">Last Updated</p>
              <p className="text-sm font-medium text-slate-700">{metadata.lastUpdated}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-slate-400" />
            <div>
              <p className="text-[11px] text-slate-400 uppercase">Records</p>
              <p className="text-sm font-medium text-slate-700">{metadata.recordCount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Sample Data Table */}
        <div className="flex-1 overflow-auto p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">Sample Data</h3>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {columns.map((col) => (
                    <th key={col} className="px-4 py-2 text-left text-xs font-semibold text-slate-500 uppercase">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sampleData.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100 last:border-0">
                    {columns.map((col) => (
                      <td key={col} className="px-4 py-2 text-slate-600 whitespace-nowrap">
                        {String(row[col])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" size="sm" icon={<Download className="h-4 w-4" />}>
            Export Sample
          </Button>
        </div>
      </div>
    </div>
  );
}
