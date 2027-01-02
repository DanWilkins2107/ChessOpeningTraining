import { Side } from '../../../../../../../../../../../../shared/Side/Side';

export const ROWS = [
  {
    side: Side.White,
    options: [
      {
        right: 'K',
        visibleLabel: 'Kingside',
        accessibleLabel: 'White kingside',
      },
      {
        right: 'Q',
        visibleLabel: 'Queenside',
        accessibleLabel: 'White queenside',
      },
    ],
  },
  {
    side: Side.Black,
    options: [
      {
        right: 'k',
        visibleLabel: 'Kingside',
        accessibleLabel: 'Black kingside',
      },
      {
        right: 'q',
        visibleLabel: 'Queenside',
        accessibleLabel: 'Black queenside',
      },
    ],
  },
];
