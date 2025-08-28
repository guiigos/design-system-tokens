const createMotionToken = (motions) => `@mixin motion-token($type, $trigger){${motions}}`;

const switchMotion = (current) => `
  @if $type == switch-${current.attributes.type} {
    transition-duration: ${current.value.velocity};
    transition-timing-function: ${current.value.vibe};
  }
`;

const spinMotion = (current) => `
  @if $type == spin-${current.attributes.type} {
    transition-duration: ${current.value.velocity};
    transition-timing-function: ${current.value.vibe};

    #{$trigger} {
      transform: rotate(${current.value.rotation});
    }
  }
`;

const expandMotion = (current) => `
  @if $type == expand-${current.attributes.type} {
    transition-duration: ${current.value.velocity};
    transition-timing-function: ${current.value.vibe};
    
    #{$trigger} {
      transform: scale(${current.value.scale});
    }
  }
`;

module.exports = {
  createMotionToken,
  switchMotion,
  spinMotion,
  expandMotion,
};