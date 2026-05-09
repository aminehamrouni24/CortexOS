'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Card } from '@/components/Card';
import { Upload, FileText, Search, Trash2 } from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  status: 'processing' | 'ready' | 'failed';
  uploadedAt: Date;
}

export default function KnowledgeHubPage() {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      name: 'Company Handbook',
      type: 'PDF',
      size: 2400,
      status: 'ready',
      uploadedAt: new Date(Date.now() - 86400000),
    },
    {
      id: '2',
      name: 'Technical Architecture',
      type: 'DOC',
      size: 1800,
      status: 'ready',
      uploadedAt: new Date(Date.now() - 172800000),
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  const handleDelete = (id: string) => {
    setDocuments(documents.filter((doc) => doc.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Knowledge Hub</h1>
            <p className="text-muted-foreground">Upload and manage your company's knowledge base</p>
          </div>

          {/* Upload Card */}
          <Card
            title="Upload Documents"
            description="Drag and drop or click to upload"
            className="mb-8 border-2 border-dashed hover:border-primary transition-colors cursor-pointer"
          >
            <div className="flex flex-col items-center justify-center py-8">
              <Upload size={32} className="text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground">Supported formats: PDF, DOC, TXT, MD</p>
            </div>
          </Card>

          {/* Search */}
          <div className="mb-6 relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Documents List */}
          <div className="space-y-3">
            <h3 className="font-semibold mb-4">Recent Documents</h3>
            {documents.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card interactive className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-muted">
                      <FileText size={24} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{doc.name}</h4>
                      <div className="flex gap-4 text-xs text-muted-foreground">
                        <span>{doc.type}</span>
                        <span>{formatFileSize(doc.size)}</span>
                        <span>{doc.uploadedAt.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        doc.status === 'ready'
                          ? 'bg-green-100 text-green-700'
                          : doc.status === 'processing'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                    </span>
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
