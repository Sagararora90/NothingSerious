// Game Registry
import PerfectCircle from './perfect-circle';
import ClickSpeedTest from './click-speed';
import ReactionTimeDemo from './reaction-time/Demo';
import ImpossibleSliderDemo from './impossible-slider/Demo';

export const games = [
  {
    id: 'perfect-circle',
    title: 'Draw a Perfect Circle',
    status: 'ACTIVE',
    component: PerfectCircle,
    color: 'bg-gradient-to-br from-fun-blue to-fun-cyan',
    thumbnail: 'src/games/perfect-circle.png'
  },
  {
    id: 'click-speed',
    title: 'Click Speed Test',
    status: 'ACTIVE',
    component: ClickSpeedTest,
    color: 'bg-gradient-to-br from-fun-purple to-fun-pink',
    thumbnail: '/thumbnails/click-speed.png' 
  },
  {
    id: 'reaction-time',
    title: 'Reaction Time Test',
    status: 'DEMO',
    component: ReactionTimeDemo,
    color: 'bg-gradient-to-br from-fun-orange to-fun-yellow',
    thumbnail: '/thumbnails/reaction-time.png'
  },
  {
    id: 'impossible-slider',
    title: 'Impossible Slider',
    status: 'DEMO',
    component: ImpossibleSliderDemo,
    color: 'bg-gradient-to-br from-fun-green to-fun-mint',
    thumbnail: '/thumbnails/impossible-slider.png'
  },

  {
    id: 'fake-loading',
    title: 'Fake Loading Bar',
    status: 'DEMO',
    component: null,
    color: 'bg-gradient-to-br from-blue-400 to-indigo-500',
    thumbnail: null
  }
];
