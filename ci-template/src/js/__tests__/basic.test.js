import sortHeroes from '../basic';

test('should be sort', () => {
  const heroes = [
    {name: 'мечник', health: 10},
    {name: 'маг', health: 100},
    {name: 'лучник', health: 80},
  ];

  const result = sortHeroes(heroes);

  expect(result).toEqual(
    [
      {name: 'маг', health: 100},
      {name: 'лучник', health: 80},  
      {name: 'мечник', health: 10},    
    ]
  );
});


