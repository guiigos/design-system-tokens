const style = require('style-dictionary');
const { 
  spinMotion, 
  switchMotion, 
  expandMotion,
  createMotionToken, 
} = require('./motions');

const registerFilter = () => {
  style.registerFilter({
    name: 'isObject',
    matcher: (token) => typeof token.value === 'object',
  });

  style.registerFilter({
    name: 'notObject',
    matcher: (token) => typeof token.value !== 'object',
  });
}

const registerFormat = () => {
  const motions = (properties) => properties.reduce((previous, current) => {
    if(current.attributes.category === 'switch') 
      return `${previous} ${switchMotion(current)}`;

    if(current.attributes.category === 'spin')
      return `${previous} ${spinMotion(current)}`;

    if(current.attributes.category === 'expand')
      return `${previous} ${expandMotion(current)}`;

    return previous;
  }, '');

  style.registerFormat({
    name: 'scss/mixin',
    formatter: ({ dictionary: { allProperties } }) => createMotionToken(motions(allProperties)),
  });
}

module.exports = {
  registerFilter,
  registerFormat,
};