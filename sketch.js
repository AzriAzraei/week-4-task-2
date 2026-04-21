/* DN1010 Experimental Interaction, Ashley Hi 2026
 * Week 4 - Generative Drawing
 * p5 Tweets Example
 */

// run one tweet at a time by uncommenting it
// comment it again before running the next one

// Fredrik Oloffson's Tweets

// this is 123 characters
i=0;function setup(){createCanvas(1200,900)}function draw(){for(j=0;j<99;)rect(i++%(1199-j++),int(i/99)%(999-j),i%12,j%16)}

