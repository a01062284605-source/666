import { Theme, Mission } from './types';

export const APP_NAME = "Mission Bridge";

export const THEMES: Theme[] = [
  {
    id: 'default',
    name: '기본 (하늘)',
    description: '맑은 하늘처럼 깨끗한 기본 테마입니다.',
    cost: 0,
    colorClass: 'text-brand-600',
    bgClass: 'bg-brand-50',
    buttonClass: 'bg-brand-500 hover:bg-brand-600 text-white',
    icon: 'fa-cloud'
  },
  {
    id: 'nature',
    name: '숲속의 힐링',
    description: '마음이 편안해지는 초록빛 숲 테마입니다.',
    cost: 100,
    colorClass: 'text-nature-900',
    bgClass: 'bg-nature-50',
    buttonClass: 'bg-nature-500 hover:bg-nature-600 text-white',
    icon: 'fa-tree'
  },
  {
    id: 'warm',
    name: '따뜻한 오후',
    description: '노을 지는 오후의 따스함을 담은 테마입니다.',
    cost: 250,
    colorClass: 'text-warm-900',
    bgClass: 'bg-warm-50',
    buttonClass: 'bg-warm-500 hover:bg-warm-600 text-white',
    icon: 'fa-sun'
  },
  {
    id: 'dark',
    name: '고요한 밤',
    description: '눈이 편안한 다크 모드 스타일 테마입니다.',
    cost: 500,
    colorClass: 'text-gray-200',
    bgClass: 'bg-gray-900',
    buttonClass: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    icon: 'fa-moon'
  }
];

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'm1',
    title: '창문 열고 1분 환기하기',
    description: '신선한 공기를 마시며 하루를 시작해보세요.',
    reward: 10,
    difficulty: 'Easy',
    completed: false,
    date: new Date().toISOString().split('T')[0]
  },
  {
    id: 'm2',
    title: '좋아하는 노래 1곡 듣기',
    description: '나를 기분 좋게 하는 노래를 감상하며 여유를 즐기세요.',
    reward: 15,
    difficulty: 'Easy',
    completed: false,
    date: new Date().toISOString().split('T')[0]
  },
  {
    id: 'm3',
    title: '책상 위 물건 3개 정리하기',
    description: '주변을 정리하면 마음도 함께 정리됩니다.',
    reward: 30,
    difficulty: 'Medium',
    completed: false,
    date: new Date().toISOString().split('T')[0]
  }
];

export const ALIAS_PREFIXES = ['용감한', '상냥한', '꾸준한', '행복한', '조용한', '활기찬'];
export const ALIAS_NOUNS = ['탐험가', '고양이', '나무', '구름', '여행자', '독서가'];
