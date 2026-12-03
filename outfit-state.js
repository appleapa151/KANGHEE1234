'use strict';

const OOTDOutfit = {
  read(search) {
    const params = new URLSearchParams(search);
    return ['bottom', 'top'].map(slot =>
      OOTD.garments.find(item => item.slot === slot && item.id === params.get(slot)) ?? null
    );
  },
  score(items) {
    return Math.min(5, items.reduce((sum, item) => sum + item.score, 0));
  },
  query(items) {
    const params = new URLSearchParams(items.map(item => [item.slot, item.id]));
    return params.size ? '?' + params : '';
  }
};
