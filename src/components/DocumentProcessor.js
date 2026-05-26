import React, { useState, useRef } from 'react';
import { useApiKey, callClaude } from '../ApiKeyContext';

const EXTRACT_PROMPT = (docType) => `You are a document extraction AI for a visa contact centre. The user uploaded a ${docType}.
Extract key fields and return ONLY valid JSON (no markdown, no backticks, no explanation):
{"name":"full name or N/A","documentNumber":"number or N/A","nationality":"nationality or N/A","dateOfBirth":"DOB or N/A","expiryDate":"expiry or N/A","issueDate":"issue date or N/A","gender":"M or F or N/A","issuingAuthority":"country or authority or N/A","validationStatus":"VALID or EXPIRED or MISSING_FIELDS","missingFields":[],"confidence":"HIGH or MEDIUM or LOW"}`;

export default function DocumentProcessor() {
  const { apiKey } = useApiKey();
  const [docType, setDocType] = useState('Passport');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [extracting, setExtracting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setResult(null);
    setError(null);
    if (f.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(f);
    } else {
      setPreview(null);
    }
  };

  const doExtract = async (isDemo = false) => {
    if (!apiKey) { alert('Please enter your Anthropic API key in the banner above.'); return; }
    setExtracting(true);
    setError(null);
    try {
      let messages;
      if (!isDemo && file && file.type.startsWith('image/') && preview) {
        const base64 = preview.split(',')[1];
        messages = [{ role: 'user', content: [
          { type: 'image', source: { type: 'base64', media_type: file.type, data: base64 } },
          { type: 'text', text: EXTRACT_PROMPT(docType) }
        ]}];
      } else {
        const note = isDemo
          ? `Generate realistic sample data for a ${docType} from UAE/India for demo purposes.`
          : `No image available (PDF uploaded — OCR not supported in browser). Generate realistic sample ${docType} data for demo.`;
        messages = [{ role: 'user', content: `${note}\n\n${EXTRACT_PROMPT(docType)}` }];
      }

      const res = await callClaude(apiKey, { model: 'claude-sonnet-4-20250514', messages });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const text = data.content?.[0]?.text || '{}';
      const clean = text.replace(/```json|```/g, '').trim();
      setResult(JSON.parse(clean));
    } catch (e) {
      setError(`Error: ${e.message}`);
    }
    setExtracting(false);
  };

  const statusStyle = result ? (
    result.validationStatus === 'VALID' ? { color: '#34a853', bg: '#e6f4ea', icon: '✅' } :
    result.validationStatus === 'EXPIRED' ? { color: '#ea4335', bg: '#fce8e6', icon: '❌' } :
    { color: '#f29900', bg: '#fef3e2', icon: '⚠️' }
  ) : null;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ background: '#ea4335', padding: '16px 20px' }}>
          <h2 style={{ margin: 0, color: '#fff', fontSize: 16, fontWeight: 600 }}>📄 Document Processing</h2>
          <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>AI extracts & validates key fields automatically</p>
        </div>
        <div style={{ padding: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 500, color: '#3c4043', display: 'block', marginBottom: 8 }}>Document Type</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Passport', 'Visa Copy', 'Emirates ID'].map(t => (
                <button key={t} onClick={() => { setDocType(t); setResult(null); }} style={{ flex: 1, padding: '8px 4px', borderRadius: 8, border: `2px solid ${docType === t ? '#ea4335' : '#e0e0e0'}`, background: docType === t ? '#fce8e6' : '#fff', color: docType === t ? '#ea4335' : '#5f6368', cursor: 'pointer', fontSize: 12, fontWeight: docType === t ? 600 : 400 }}>{t}</button>
              ))}
            </div>
          </div>

          <div onClick={() => inputRef.current.click()} onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }} onDragOver={e => e.preventDefault()}
            style={{ border: '2px dashed #dadce0', borderRadius: 12, padding: '32px 20px', textAlign: 'center', cursor: 'pointer', background: '#f8f9fa', marginBottom: 16 }}>
            {preview ? (
              <img src={preview} alt="doc" style={{ maxHeight: 140, maxWidth: '100%', borderRadius: 8 }} />
            ) : (
              <>
                <div style={{ fontSize: 40, marginBottom: 8 }}>📎</div>
                <div style={{ fontSize: 14, color: '#3c4043', fontWeight: 500 }}>Drop image here or click to upload</div>
                <div style={{ fontSize: 12, color: '#9aa0a6', marginTop: 4 }}>Best: JPG or PNG photo of document</div>
              </>
            )}
          </div>
          <input ref={inputRef} type="file" accept="image/*,.pdf" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />

          {file && <div style={{ fontSize: 13, color: '#34a853', marginBottom: 12 }}>✅ {file.name} ready</div>}

          <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
            <button onClick={() => doExtract(false)} disabled={!file || extracting} style={{ flex: 1, background: !file || extracting ? '#ccc' : '#ea4335', color: '#fff', border: 'none', borderRadius: 10, padding: 12, fontWeight: 600, cursor: !file || extracting ? 'not-allowed' : 'pointer', fontSize: 14 }}>
              {extracting ? '⏳ Extracting...' : '🔍 Extract with AI'}
            </button>
            <button onClick={() => doExtract(true)} disabled={extracting} style={{ flex: 1, background: '#fff', color: '#1a73e8', border: '2px solid #1a73e8', borderRadius: 10, padding: 12, fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
              🎭 Demo Extract
            </button>
          </div>

          <div style={{ background: '#f0f7ff', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#5f6368' }}>
            💡 <strong>Tip:</strong> Upload a JPG/PNG photo of a passport for real extraction, or click <em>Demo Extract</em> to see AI-generated sample data instantly.
          </div>

          {error && <div style={{ color: '#ea4335', fontSize: 13, marginTop: 10, background: '#fce8e6', padding: '10px 14px', borderRadius: 8 }}>{error}</div>}
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e0e0e0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e0e0e0' }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#202124' }}>🗂️ Extracted Data</h2>
        </div>
        <div style={{ padding: 20 }}>
          {!result && !extracting && (
            <div style={{ textAlign: 'center', padding: '50px 20px', color: '#9aa0a6' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <div style={{ fontSize: 14 }}>Upload a document photo or click "Demo Extract" to see AI extraction</div>
            </div>
          )}
          {extracting && (
            <div style={{ textAlign: 'center', padding: '50px 20px' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div>
              <div style={{ color: '#1a73e8', fontWeight: 500 }}>Claude AI is analysing document...</div>
              <div style={{ color: '#9aa0a6', fontSize: 13, marginTop: 4 }}>Extracting & validating fields</div>
            </div>
          )}
          {result && !extracting && (
            <>
              <div style={{ background: statusStyle.bg, borderRadius: 10, padding: '10px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 18 }}>{statusStyle.icon}</span>
                <div>
                  <div style={{ color: statusStyle.color, fontWeight: 600, fontSize: 14 }}>Status: {result.validationStatus}</div>
                  <div style={{ fontSize: 12, color: '#5f6368' }}>AI Confidence: {result.confidence}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[['👤 Full Name', result.name],['🔢 Document Number', result.documentNumber],['🌍 Nationality', result.nationality],['🎂 Date of Birth', result.dateOfBirth],['📅 Issue Date', result.issueDate],['⏳ Expiry Date', result.expiryDate],['👤 Gender', result.gender],['🏛️ Issuing Authority', result.issuingAuthority]].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0', fontSize: 13 }}>
                    <span style={{ color: '#5f6368' }}>{label}</span>
                    <span style={{ fontWeight: 500, color: val === 'N/A' ? '#ea4335' : '#202124' }}>{val || 'N/A'}</span>
                  </div>
                ))}
              </div>
              {result.missingFields?.length > 0 && (
                <div style={{ background: '#fef3e2', borderRadius: 10, padding: 12, marginTop: 12 }}>
                  <div style={{ color: '#f29900', fontWeight: 600, fontSize: 13 }}>⚠️ Missing Fields: {result.missingFields.join(', ')}</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
