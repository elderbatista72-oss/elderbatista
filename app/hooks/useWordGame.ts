"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { BANCO_EMOJIS, EmojiWord, shuffleSilabas } from "@/app/data/emojiData";
import { useSpeechSynthesis } from "./useSpeechSynthesis";

export type Dificuldade = "facil" | "medio" | "dificil";

export interface EmojiWordData {
  emoji: string;
  nome: string;
  silabas: string[];
  shuffledSilabas: string[];
  syllableGroups: number[];
}

interface UseWordGameConfig {
  quantidade: number;
  dificuldade: Dificuldade;
}

interface UseWordGameReturn {
  currentWord: EmojiWordData | null;
  selectedSyllables: string[];
  options: string[];
  isCorrect: boolean | null;
  showResult: boolean;
  speakWord: () => void;
  speakPrompt: () => void;
  selectSyllable: (syllable: string) => void;
  clearSelection: () => void;
  nextWord: () => void;
  acertos: number;
  erros: number;
  progresso: number;
  totalPalavras: number;
  resetCounters: () => void;
  jogoEncerrado: boolean;
}

function calcularSyllableGroups(nome: string, silabas: string[]): number[] {
  const partes = nome.split(" ");
  if (partes.length <= 1) return [];
  
  const totalChars = partes.reduce((sum, p) => sum + p.length, 0);
  const grupos: number[] = [];
  
  let grupoAtual = 0;
  let silsNoGrupo = 0;
  
  for (let i = 0; i < silabas.length; i++) {
    grupos.push(grupoAtual);
    silsNoGrupo++;
    
    const charsDaPalavra = partes[grupoAtual].length;
    const proporcaoPalavra = charsDaPalavra / totalChars;
    const silsEstimadas = Math.max(1, Math.round(proporcaoPalavra * silabas.length));
    
    if (silsNoGrupo >= silsEstimadas && grupoAtual < partes.length - 1) {
      grupoAtual++;
      silsNoGrupo = 0;
    }
  }
  
  return grupos;
}

function getPalavrasPorDificuldade(quantidade: number, dificuldade: Dificuldade): EmojiWord[] {
  let palavrasFiltradas: EmojiWord[];

  switch (dificuldade) {
    case "facil":
      palavrasFiltradas = BANCO_EMOJIS.filter(p => p.silabas.length >= 1 && p.silabas.length <= 3);
      break;
    case "medio":
      palavrasFiltradas = BANCO_EMOJIS.filter(p => p.silabas.length >= 4 && p.silabas.length <= 5);
      break;
    case "dificil":
      palavrasFiltradas = BANCO_EMOJIS.filter(p => p.silabas.length >= 6);
      break;
    default:
      palavrasFiltradas = BANCO_EMOJIS;
  }

  const shuffled = [...palavrasFiltradas].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(quantidade, shuffled.length));
}

function generateOptionsWithDistractors(silabasCorretas: string[]): string[] {
  return [...silabasCorretas].sort(() => Math.random() - 0.5);
}

export function useWordGame(config?: UseWordGameConfig): UseWordGameReturn {
  const [palavrasSessao, setPalavrasSessao] = useState<EmojiWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState<EmojiWordData | null>(null);
  const [selectedSyllables, setSelectedSyllables] = useState<string[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [acertos, setAcertos] = useState(0);
  const [erros, setErros] = useState(0);
  const [jogoEncerrado, setJogoEncerrado] = useState(false);
  const initializedRef = useRef(false);
  const configRef = useRef(config);
  const { speak } = useSpeechSynthesis();

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  const initializeSessao = useCallback(() => {
    if (!initializedRef.current && configRef.current) {
      const palavras = getPalavrasPorDificuldade(
        configRef.current.quantidade,
        configRef.current.dificuldade
      );
      setPalavrasSessao(palavras);
      setJogoEncerrado(false);
      initializedRef.current = true;
    }
  }, []);

  const loadWord = useCallback((excludeNome?: string) => {
    if (jogoEncerrado) return;
    
    let novaLista = palavrasSessao;
    let novoIndex = currentIndex;
    
    if (excludeNome) {
      novoIndex = currentIndex;
    }

    const palavra = novaLista[novoIndex];
    
    if (!palavra || (excludeNome && palavra.nome === excludeNome)) {
      const nextIndex = novoIndex + 1;
      if (nextIndex >= novaLista.length) {
        setJogoEncerrado(true);
        return;
      }
      const proximaPalavra = novaLista[nextIndex];
      if (proximaPalavra) {
        const optionsWithDistractors = generateOptionsWithDistractors(proximaPalavra.silabas);
        const groups = calcularSyllableGroups(proximaPalavra.nome, proximaPalavra.silabas);
        setCurrentWord({
          ...proximaPalavra,
          shuffledSilabas: optionsWithDistractors,
          syllableGroups: groups
        });
        setSelectedSyllables([]);
        setOptions(optionsWithDistractors);
        setIsCorrect(null);
        setShowResult(false);
        setCurrentIndex(nextIndex);
      }
      return;
    }

    const optionsWithDistractors = generateOptionsWithDistractors(palavra.silabas);
    const groups = calcularSyllableGroups(palavra.nome, palavra.silabas);
    setCurrentWord({
      ...palavra,
      shuffledSilabas: optionsWithDistractors,
      syllableGroups: groups
    });
    setSelectedSyllables([]);
    setOptions(optionsWithDistractors);
    setIsCorrect(null);
    setShowResult(false);
  }, [palavrasSessao, currentIndex, jogoEncerrado]);

  useEffect(() => {
    initializeSessao();
  }, [initializeSessao]);

  useEffect(() => {
    if (palavrasSessao.length > 0 && !currentWord && !jogoEncerrado) {
      loadWord();
    }
  }, [palavrasSessao, currentWord, loadWord, jogoEncerrado]);

  const speakPrompt = useCallback(() => {
    if (currentWord?.nome) {
      speak(currentWord.nome);
    }
  }, [currentWord, speak]);

  const speakWord = useCallback(() => {
    if (currentWord?.nome) {
      speak(currentWord.nome);
    }
  }, [currentWord, speak]);

  const selectSyllable = useCallback((syllable: string) => {
    if (!currentWord || showResult || jogoEncerrado) return;

    const newSelected = [...selectedSyllables, syllable];
    setSelectedSyllables(newSelected);

    const newOptions = options.filter(o => o !== syllable);
    setOptions(newOptions);

    if (newSelected.length === currentWord.silabas.length) {
      const correct = validateAnswer(newSelected, currentWord.silabas);
      setIsCorrect(correct);
      setShowResult(true);

      if (correct) {
        setAcertos(prev => prev + 1);
      } else {
        setErros(prev => prev + 1);
      }

      setTimeout(() => {
        const nextIndex = currentIndex + 1;
        
        if (nextIndex >= palavrasSessao.length) {
          setJogoEncerrado(true);
          return;
        }
        
        setCurrentIndex(nextIndex);
        loadWord(currentWord.nome);
      }, 1500);
    }
  }, [currentWord, selectedSyllables, options, showResult, loadWord, currentIndex, palavrasSessao.length, jogoEncerrado]);

  const clearSelection = useCallback(() => {
    if (!currentWord) return;
    const shuffled = shuffleSilabas(currentWord.silabas);
    setSelectedSyllables([]);
    setOptions(shuffled);
    setIsCorrect(null);
    setShowResult(false);
  }, [currentWord]);

  const nextWord = useCallback(() => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= palavrasSessao.length) {
      setJogoEncerrado(true);
      return;
    }
    setCurrentIndex(nextIndex);
    loadWord(currentWord?.nome);
  }, [loadWord, currentIndex, palavrasSessao.length, currentWord]);

  const resetCounters = useCallback(() => {
    setAcertos(0);
    setErros(0);
    setCurrentIndex(0);
    setJogoEncerrado(false);
    if (configRef.current) {
      const novaSessao = getPalavrasPorDificuldade(
        configRef.current.quantidade,
        configRef.current.dificuldade
      );
      setPalavrasSessao(novaSessao);
    }
    initializedRef.current = true;
  }, []);

  return {
    currentWord,
    selectedSyllables,
    options,
    isCorrect,
    showResult,
    speakWord,
    speakPrompt,
    selectSyllable,
    clearSelection,
    nextWord,
    acertos,
    erros,
    progresso: currentIndex + 1,
    totalPalavras: palavrasSessao.length || config?.quantidade || 50,
    resetCounters,
    jogoEncerrado,
  };
}

function validateAnswer(selectedSyllables: string[], correctSyllables: string[]): boolean {
  if (selectedSyllables.length !== correctSyllables.length) return false;

  const selected = selectedSyllables.map(s => s.toUpperCase());
  const correct = correctSyllables.map(s => s.toUpperCase());

  return selected.every((s, i) => s === correct[i]);
}
