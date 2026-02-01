import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Type, List, TableProperties, Layers, Star, GitMerge } from 'lucide-react';
import { Card } from './UI';
import { 
  VOWELS, 
  SPECIAL_VOWELS, 
  CONSONANTS, 
  SPECIAL_CONSONANTS, 
  TRANSCRIPTION_WORDS,
  PHONETIC_VOWELS,
  PHONETIC_CONSONANTS,
  NUMERALS,
  LETTER_CLASSIFICATIONS,
  PHONETIC_RULES,
  SANDHI_DEFINITIONS,
  SANDHI_RULES_DATA
} from '../transcriptionData';

export const Grammar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rules' | 'phonetics' | 'classification' | 'special' | 'sandhi' | 'words'>('rules');

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="text-center space-y-3 pt-6 pb-2">
        <h1 className="text-3xl md:text-5xl font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-500 leading-tight">
          Transcription Guide
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
          Standard Romanization, Pronunciation, and Grammar rules for Bishnupriya Manipuri.
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-2 md:gap-4 mb-6 flex-wrap px-2">
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
            activeTab === 'rules'
              ? 'bg-sky-500/20 text-sky-400 border border-sky-500/50'
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <Type className="w-3 h-3 md:w-4 md:h-4" /> Rules
        </button>
        <button
          onClick={() => setActiveTab('phonetics')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
            activeTab === 'phonetics'
              ? 'bg-sky-500/20 text-sky-400 border border-sky-500/50'
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <TableProperties className="w-3 h-3 md:w-4 md:h-4" /> Phonetics
        </button>
        <button
          onClick={() => setActiveTab('classification')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
            activeTab === 'classification'
              ? 'bg-sky-500/20 text-sky-400 border border-sky-500/50'
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <Layers className="w-3 h-3 md:w-4 md:h-4" /> Class
        </button>
        <button
          onClick={() => setActiveTab('special')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
            activeTab === 'special'
              ? 'bg-sky-500/20 text-sky-400 border border-sky-500/50'
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <Star className="w-3 h-3 md:w-4 md:h-4" /> Special
        </button>
        <button
          onClick={() => setActiveTab('sandhi')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
            activeTab === 'sandhi'
              ? 'bg-sky-500/20 text-sky-400 border border-sky-500/50'
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <GitMerge className="w-3 h-3 md:w-4 md:h-4" /> Sandhi
        </button>
        <button
          onClick={() => setActiveTab('words')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
            activeTab === 'words'
              ? 'bg-sky-500/20 text-sky-400 border border-sky-500/50'
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          }`}
        >
          <List className="w-3 h-3 md:w-4 md:h-4" /> Words
        </button>
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'rules' && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Vowels */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-400">অ</span>
                Vowels (স্বরবর্ণ)
              </h2>
              <Card className="overflow-hidden border-sky-500/20">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                      <tr>
                        <th className="px-4 py-3">Eng</th>
                        <th className="px-4 py-3">Bangla</th>
                        <th className="px-4 py-3">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300">
                      {VOWELS.map((rule, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2.5 font-mono text-sky-300">{rule.english}</td>
                          <td className="px-4 py-2.5 font-bold">{rule.bangla}</td>
                          <td className="px-4 py-2.5 text-gray-400">{rule.example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              <h3 className="text-lg font-bold text-gray-300 mt-6">Special Vowels</h3>
              <Card className="overflow-hidden border-sky-500/20">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <tbody className="divide-y divide-white/5 text-gray-300">
                      {SPECIAL_VOWELS.map((rule, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2.5 font-mono text-sky-300 w-1/4">{rule.english}</td>
                          <td className="px-4 py-2.5 font-bold w-1/4">{rule.bangla}</td>
                          <td className="px-4 py-2.5 text-gray-400">{rule.example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            {/* Consonants */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-400">ক</span>
                Consonants (ব্যঞ্জনবর্ণ)
              </h2>
              <Card className="overflow-hidden border-sky-500/20">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                     <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                      <tr>
                        <th className="px-4 py-3">Eng</th>
                        <th className="px-4 py-3">Bangla</th>
                        <th className="px-4 py-3">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300">
                      {CONSONANTS.map((rule, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2.5 font-mono text-sky-300">{rule.english}</td>
                          <td className="px-4 py-2.5 font-bold">{rule.bangla}</td>
                          <td className="px-4 py-2.5 text-gray-400">{rule.example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

               <h3 className="text-lg font-bold text-gray-300 mt-6">Special Consonants</h3>
              <Card className="overflow-hidden border-sky-500/20">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <tbody className="divide-y divide-white/5 text-gray-300">
                      {SPECIAL_CONSONANTS.map((rule, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2.5 font-mono text-sky-300 w-1/4">{rule.english}</td>
                          <td className="px-4 py-2.5 font-bold w-1/4">{rule.bangla}</td>
                          <td className="px-4 py-2.5 text-gray-400">{rule.note || rule.example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'phonetics' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Vowels & Diacritics</h2>
              <Card className="overflow-hidden border-sky-500/20">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                      <tr>
                        <th className="px-4 py-3">Char</th>
                        <th className="px-4 py-3">Roman</th>
                        <th className="px-4 py-3">Pronunciation (Approx IPA)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300">
                      {PHONETIC_VOWELS.map((rule, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2.5 font-bold text-lg">{rule.bangla}</td>
                          <td className="px-4 py-2.5 font-mono text-sky-300">{rule.english}</td>
                          <td className="px-4 py-2.5 text-gray-400">{rule.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
              
              <h2 className="text-xl font-bold text-white mt-8">Numerals (0-10)</h2>
              <Card className="overflow-hidden border-sky-500/20">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                      <tr>
                        <th className="px-4 py-3">Digit</th>
                        <th className="px-4 py-3">Roman</th>
                        <th className="px-4 py-3">Name</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300">
                      {NUMERALS.map((rule, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2.5 font-bold text-lg">{rule.bangla}</td>
                          <td className="px-4 py-2.5 font-mono text-sky-300">{rule.english}</td>
                          <td className="px-4 py-2.5 text-gray-400">{rule.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Consonants</h2>
              <Card className="overflow-hidden border-sky-500/20">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                      <tr>
                        <th className="px-4 py-3">Char</th>
                        <th className="px-4 py-3">Roman</th>
                        <th className="px-4 py-3">Pronunciation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300">
                      {PHONETIC_CONSONANTS.map((rule, i) => (
                        <tr key={i} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-2.5 font-bold text-lg">{rule.bangla}</td>
                          <td className="px-4 py-2.5 font-mono text-sky-300">{rule.english}</td>
                          <td className="px-4 py-2.5 text-gray-400">{rule.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'classification' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {LETTER_CLASSIFICATIONS.map((item, i) => (
                <Card key={i} className="p-5 hover:bg-white/5 transition-colors" gradientBorder>
                  <h3 className="text-lg font-bold text-sky-400 mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm mb-3">{item.description}</p>
                  {item.subItems && (
                    <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
                      {item.subItems.map((sub, idx) => (
                        <li key={idx} className="pl-1">{sub}</li>
                      ))}
                    </ul>
                  )}
                  {item.note && <p className="text-xs text-gray-500 mt-3 italic bg-white/5 p-2 rounded">{item.note}</p>}
                </Card>
              ))}
            </div>

            <Card className="p-5 border-l-4 border-yellow-500 bg-yellow-500/5">
              <h4 className="font-bold text-yellow-500 mb-2">Pronunciation Note</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                While the script used is Bengali, the phonetic values in Bishnupriya Manipuri may differ from Standard Bengali. 
                For example, "খ" is often pronounced closer to "ri" (রি), and the language generally does not distinguish 
                between long and short vowels (like ই vs ঈ) as strictly as Sanskrit does.
              </p>
            </Card>
          </div>
        )}

        {activeTab === 'special' && (
          <div className="space-y-6">
            <div className="grid gap-6">
              {PHONETIC_RULES.map((item, i) => (
                <Card key={i} className="p-6 hover:bg-white/5 transition-colors" gradientBorder>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-sky-500/10 text-sky-400">
                      <Star className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-300 mb-4">{item.description}</p>
                      {item.subItems && (
                        <ul className="space-y-2">
                          {item.subItems.map((sub, idx) => (
                            <li key={idx} className="text-gray-400 text-sm flex gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-sky-500/50 mt-1.5 flex-shrink-0" />
                              <span>{sub}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sandhi' && (
          <div className="space-y-6">
            {/* Definitions */}
            <div className="grid gap-6">
              {SANDHI_DEFINITIONS.map((item, i) => (
                <Card key={i} className="p-6 hover:bg-white/5 transition-colors" gradientBorder>
                   <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-sky-500/10 text-sky-400">
                      <GitMerge className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-300 mb-4">{item.description}</p>
                      {item.subItems && (
                        <ul className="space-y-2">
                          {item.subItems.map((sub, idx) => (
                            <li key={idx} className="text-gray-400 text-sm flex gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-sky-500/50 mt-1.5 flex-shrink-0" />
                              <span>{sub}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Rules Tables */}
            <h2 className="text-xl font-bold text-white pt-4">Sanskrit Vowel Sandhi Rules</h2>
            <div className="grid gap-6">
               {SANDHI_RULES_DATA.map((section, i) => (
                 <Card key={i} className="overflow-hidden border-sky-500/20">
                    <div className="p-4 bg-white/5 border-b border-white/5">
                        <h3 className="text-lg font-bold text-sky-100">{section.title}</h3>
                        {section.description && <p className="text-sm text-gray-400 mt-1">{section.description}</p>}
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                          <tr>
                            <th className="px-4 py-3 w-1/4">Rule (Sandhi)</th>
                            <th className="px-4 py-3 w-1/3">Example</th>
                            <th className="px-4 py-3">After Sandhi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-300">
                          {section.rows.map((row, idx) => (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                              <td className="px-4 py-2.5 font-mono text-sky-300">{row.rule}</td>
                              <td className="px-4 py-2.5 font-medium">{row.example}</td>
                              <td className="px-4 py-2.5 text-white font-bold">{row.result}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                 </Card>
               ))}
            </div>

            {/* Note */}
            <Card className="p-4 border-l-4 border-yellow-500 bg-yellow-500/5 mt-4">
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-yellow-500 block mb-1">Note:</strong>
                These rules are part of Sanskrit grammar but are often referenced when describing the structure of words in Bishnupriya Manipuri, especially for tatsama (directly borrowed) Sanskrit words.
              </p>
            </Card>
          </div>
        )}

        {activeTab === 'words' && (
          <div className="space-y-4">
             <div className="flex justify-between items-center px-2">
                <h2 className="text-xl font-bold text-white">Vocabulary Examples</h2>
                <span className="text-sm text-gray-400">{TRANSCRIPTION_WORDS.length} items</span>
             </div>
             
             <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {TRANSCRIPTION_WORDS.map((word) => (
                  <Card key={word.id} className="p-4 hover:border-sky-500/40 transition-all group" gradientBorder>
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono text-sky-300 font-bold bg-sky-900/20 px-2 py-0.5 rounded text-sm">
                        {word.script}
                      </span>
                      <span className="text-xs text-gray-500">#{word.id}</span>
                    </div>
                    
                    <div className="space-y-2">
                       <div>
                          <p className="text-lg font-bold text-white">{word.bangla}</p>
                       </div>
                       
                       <div className="pt-2 border-t border-white/5 space-y-1">
                          <p className="text-sm text-gray-300">
                            <span className="text-gray-500 text-xs uppercase mr-2">Meaning:</span>
                            {word.banglaMeaning}
                          </p>
                          <p className="text-sm text-gray-400">
                            <span className="text-gray-500 text-xs uppercase mr-2">Hindi:</span>
                            {word.hindiMeaning}
                          </p>
                           <p className="text-sm text-sky-100 font-medium">
                            <span className="text-sky-500/70 text-xs uppercase mr-2">Eng:</span>
                            {word.englishMeaning}
                          </p>
                       </div>
                    </div>
                  </Card>
                ))}
             </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};