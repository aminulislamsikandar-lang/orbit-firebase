// Class 11 Physics (NCERT, English medium). Question ids start with ch11p<chapter>-. Ready answers: public/answers-phy11.js.
// Exercise questions are written in our own words; numbers match the NCERT book.
const Q = (id, no, label, text, extra = {}) => ({ id, no, label, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

const COURSE = module.exports = {
  id: 'c11-physics',
  subject: 'Physics',
  class: 11,
  chapters: [
    {
      no: 1, title: 'Units and Measurement', kind: 'Chapter 1',
      context: "Class 11 Physics (NCERT) Chapter 1, Units and Measurement. SI base units, radian and steradian, significant figures and rounding, dimensions of physical quantities, dimensional analysis.",
      sections: [
        sec('Exercises', 'units and measurement class 11 physics', [
          Q('ch11p1-1', 1, '1.1', "Fill in the blanks.", { parts: ["(a) Volume of a cube of side 1 cm = ____ m³", "(b) Surface area of a solid cylinder of radius 2.0 cm and height 10.0 cm = ____ mm²", "(c) A vehicle at 18 km h⁻¹ covers ____ m in 1 s", "(d) Relative density of lead is 11.3. Its density is ____ g cm⁻³ or ____ kg m⁻³"] }),
          Q('ch11p1-2', 2, '1.2', "Fill in the blanks by converting the units.", { parts: ["(a) 1 kg m² s⁻² = ____ g cm² s⁻²", "(b) 1 m = ____ ly", "(c) 3.0 m s⁻² = ____ km h⁻²", "(d) G = 6.67 × 10⁻¹¹ N m² kg⁻² = ____ cm³ s⁻² g⁻¹"] }),
          Q('ch11p1-3', 3, '1.3', "A calorie is about 4.2 J (1 J = 1 kg m² s⁻²). If the units of mass, length and time are α kg, β m and γ s, show that a calorie is 4.2 α⁻¹ β⁻² γ² in the new units."),
          Q('ch11p1-4', 4, '1.4', "\"Calling a dimensional quantity large or small is meaningless without a standard of comparison.\" Explain, and reframe these statements where needed.", { parts: ["(a) Atoms are very small objects", "(b) A jet plane moves with great speed", "(c) The mass of Jupiter is very large", "(d) The air in this room contains a large number of molecules", "(e) A proton is much more massive than an electron", "(f) The speed of sound is much smaller than the speed of light"] }),
          Q('ch11p1-5', 5, '1.5', "The unit of length is chosen so that the speed of light in vacuum is 1. Light takes 8 min 20 s from the Sun to the Earth. What is this distance in the new unit?"),
          Q('ch11p1-6', 6, '1.6', "Which is the most precise device for measuring length?", { parts: ["(a) Vernier callipers with 20 divisions on the sliding scale", "(b) Screw gauge with pitch 1 mm and 100 circular divisions", "(c) Optical instrument that measures to within a wavelength of light"] }),
          Q('ch11p1-7', 7, '1.7', "Through a microscope of magnification 100, the average width of a hair (20 observations) is 3.5 mm. Estimate its thickness."),
          Q('ch11p1-8', 8, '1.8', "Answer the following.", { parts: ["(a) How will you estimate the diameter of a thread using a metre scale?", "(b) Can a screw gauge (pitch 1.0 mm, 200 divisions) be made arbitrarily accurate by adding circular divisions?", "(c) Why are 100 measurements of a rod's diameter more reliable than 5?"] }),
          Q('ch11p1-9', 9, '1.9', "A house covers 1.75 cm² on a 35 mm slide and 1.55 m² on the screen. Find the linear magnification."),
          Q('ch11p1-10', 10, '1.10', "State the number of significant figures.", { parts: ["(a) 0.007 m²", "(b) 2.64 × 10²⁴ kg", "(c) 0.2370 g cm⁻³", "(d) 6.320 J", "(e) 6.032 N m⁻²", "(f) 0.0006032 m²"] }),
          Q('ch11p1-11', 11, '1.11', "A rectangular metal sheet is 4.234 m long, 1.005 m wide and 2.01 cm thick. Give its area and volume to the correct significant figures."),
          Q('ch11p1-12', 12, '1.12', "A box weighs 2.30 kg on a grocer's balance. Gold pieces of 20.15 g and 20.17 g are put in it. Find (a) the total mass, (b) the difference of the masses of the pieces, to correct significant figures."),
          Q('ch11p1-13', 13, '1.13', "A boy writes the relativistic mass as m = m₀ / (1 − v²)^½, forgetting where to put c. Where should it go?"),
          Q('ch11p1-14', 14, '1.14', "1 Å = 10⁻¹⁰ m and the size of a hydrogen atom is about 0.5 Å. Find the total atomic volume of a mole of hydrogen atoms in m³."),
          Q('ch11p1-15', 15, '1.15', "One mole of an ideal gas at STP occupies 22.4 L. Find the ratio of molar volume to the atomic volume of a mole of hydrogen (size of the molecule about 1 Å). Why is it so large?"),
          Q('ch11p1-16', 16, '1.16', "From a fast moving train, nearby trees seem to rush backwards but distant objects such as the Moon seem still. Explain."),
          Q('ch11p1-17', 17, '1.17', "The Sun is a hot plasma. Would its mass density be in the range of solids and liquids, or of gases? Check using mass 2.0 × 10³⁰ kg and radius 7.0 × 10⁸ m.")
        ])
      ]
    },
    {
      no: 2, title: 'Motion in a Straight Line', kind: 'Chapter 2',
      context: "Class 11 Physics (NCERT) Chapter 2, Motion in a Straight Line. Instantaneous velocity and acceleration, x-t and v-t graphs, average speed and velocity, kinematic equations for uniform acceleration, free fall.",
      sections: [
        sec('Exercises', 'motion in a straight line class 11 physics', [
          Q('ch11p2-1', 1, '2.1', "In which of these motions can the body be treated as a point object?", { parts: ["(a) A railway carriage moving without jerks between two stations", "(b) A monkey sitting on a man cycling smoothly on a circular track", "(c) A spinning cricket ball that turns sharply on hitting the ground", "(d) A tumbling beaker that has slipped off a table"] }),
          Q('ch11p2-2', 2, '2.2', "See the figure (x-t graphs of children A and B going from school O to homes P and Q). Choose the correct entry.", { parts: ["(a) (A/B) lives closer to the school", "(b) (A/B) starts earlier", "(c) (A/B) walks faster", "(d) They reach home at the (same/different) time", "(e) (A/B) overtakes (B/A) (once/twice)"] }),
          Q('ch11p2-3', 3, '2.3', "A woman leaves home at 9.00 am, walks at 5 km h⁻¹ to her office 2.5 km away, stays till 5.00 pm and returns by auto at 25 km h⁻¹. Plot her x-t graph."),
          Q('ch11p2-4', 4, '2.4', "A drunkard takes 5 steps forward and 3 back, repeatedly. Each step is 1 m and takes 1 s. Plot the x-t graph and find when he falls into a pit 13 m from the start."),
          Q('ch11p2-5', 5, '2.5', "A car moving at 126 km h⁻¹ is stopped within 200 m. Find the uniform retardation and the time taken."),
          Q('ch11p2-6', 6, '2.6', "A ball is thrown upwards at 29.4 m s⁻¹.", { parts: ["(a) Direction of acceleration during upward motion?", "(b) Velocity and acceleration at the highest point?", "(c) With x = 0, t = 0 at the highest point and downward positive, give the signs of x, v and a going up and coming down", "(d) Maximum height and time to return (g = 9.8 m s⁻²)"] }),
          Q('ch11p2-7', 7, '2.7', "True or false, with reasons, for one-dimensional motion:", { parts: ["(a) With zero speed, a particle may have non-zero acceleration", "(b) With zero speed, it may have non-zero velocity", "(c) With constant speed, it must have zero acceleration", "(d) With positive acceleration, it must be speeding up"] }),
          Q('ch11p2-8', 8, '2.8', "A ball is dropped from 90 m. It loses one tenth of its speed at each bounce. Plot the speed-time graph from t = 0 to 12 s (g = 9.8 m s⁻²)."),
          Q('ch11p2-9', 9, '2.9', "Explain with examples the difference between:", { parts: ["(a) Magnitude of displacement and total path length", "(b) Magnitude of average velocity and average speed"] }),
          Q('ch11p2-10', 10, '2.10', "A man walks to a market 2.5 km away at 5 km h⁻¹ and at once walks back at 7.5 km h⁻¹. Find the magnitude of average velocity and the average speed.", { parts: ["(i) 0 to 30 min", "(ii) 0 to 50 min", "(iii) 0 to 40 min"] }),
          Q('ch11p2-11', 11, '2.11', "Why is instantaneous speed always equal to the magnitude of instantaneous velocity?"),
          Q('ch11p2-12', 12, '2.12', "See the figure. Which of the graphs (a) to (d) cannot represent one-dimensional motion?"),
          Q('ch11p2-13', 13, '2.13', "See the figure. Is it right to say the particle moves in a straight line for t < 0 and on a parabola for t > 0? If not, suggest a physical context."),
          Q('ch11p2-14', 14, '2.14', "A police van moving at 30 km h⁻¹ fires a bullet at a thief's car moving the same way at 192 km h⁻¹. The muzzle speed is 150 m s⁻¹. With what speed does the bullet hit the car?"),
          Q('ch11p2-15', 15, '2.15', "See the figure. Suggest a physical situation for graphs (a), (b) and (c)."),
          Q('ch11p2-16', 16, '2.16', "See the figure (simple harmonic motion). Give the signs of position, velocity and acceleration.", { parts: ["t = 0.3 s", "t = 1.2 s", "t = −1.2 s"] }),
          Q('ch11p2-17', 17, '2.17', "See the figure. In which of the three equal intervals is the average speed greatest and least? Give the sign of average velocity in each."),
          Q('ch11p2-18', 18, '2.18', "See the figure (speed-time graph). In which interval is the average acceleration greatest in magnitude and the average speed greatest? Give the signs of v and a, and the acceleration at A, B, C and D.")
        ])
      ]
    },
    {
      no: 3, title: 'Motion in a Plane', kind: 'Chapter 3',
      context: "Class 11 Physics (NCERT) Chapter 3, Motion in a Plane. Scalars and vectors, vector addition and resolution, motion with constant acceleration, projectile motion, uniform circular motion.",
      sections: [
        sec('Exercises', 'motion in a plane class 11 physics', [
          Q('ch11p3-1', 1, '3.1', "State whether each quantity is a scalar or a vector: volume, mass, speed, acceleration, density, number of moles, velocity, angular frequency, displacement, angular velocity."),
          Q('ch11p3-2', 2, '3.2', "Pick out the two scalars: force, angular momentum, work, current, linear momentum, electric field, average velocity, magnetic moment, relative velocity."),
          Q('ch11p3-3', 3, '3.3', "Pick out the only vector: temperature, pressure, impulse, time, power, total path length, energy, gravitational potential, coefficient of friction, charge."),
          Q('ch11p3-4', 4, '3.4', "State with reasons whether these operations are meaningful.", { parts: ["(a) Adding any two scalars", "(b) Adding a scalar to a vector of the same dimensions", "(c) Multiplying any vector by any scalar", "(d) Multiplying any two scalars", "(e) Adding any two vectors", "(f) Adding a component of a vector to the same vector"] }),
          Q('ch11p3-5', 5, '3.5', "True or false, with reasons:", { parts: ["(a) The magnitude of a vector is always a scalar", "(b) Each component of a vector is always a scalar", "(c) Total path length always equals the magnitude of displacement", "(d) Average speed is greater than or equal to the magnitude of average velocity", "(e) Three vectors not in one plane can never add up to a null vector"] }),
          Q('ch11p3-6', 6, '3.6', "Establish these vector inequalities. When does equality hold?", { parts: ["(a) |a + b| ≤ |a| + |b|", "(b) |a + b| ≥ ||a| − |b||", "(c) |a − b| ≤ |a| + |b|", "(d) |a − b| ≥ ||a| − |b||"] }),
          Q('ch11p3-7', 7, '3.7', "Given a + b + c + d = 0, which statements are correct?", { parts: ["(a) a, b, c and d must each be a null vector", "(b) |a + c| = |b + d|", "(c) |a| can never be greater than |b| + |c| + |d|", "(d) b + c lies in the plane of a and d if they are not collinear, and along their line if they are"] }),
          Q('ch11p3-8', 8, '3.8', "Three girls skate from P to the diametrically opposite point Q of a circular ice ground of radius 200 m along the paths shown. Find the magnitude of displacement of each. For which girl does it equal the path length?"),
          Q('ch11p3-9', 9, '3.9', "A cyclist starts from centre O of a circular park of radius 1 km, reaches edge P, cycles along the circumference to Q and returns along QO, as shown. The trip takes 10 min. Find:", { parts: ["(a) Net displacement", "(b) Average velocity", "(c) Average speed"] }),
          Q('ch11p3-10', 10, '3.10', "A motorist turns left by 60° after every 500 m. Starting from a turn, find the displacement at the third, sixth and eighth turn and compare with the path length."),
          Q('ch11p3-11', 11, '3.11', "A dishonest cabman takes a passenger to a hotel 10 km away (straight road) by a 23 km route in 28 min. Find:", { parts: ["(a) Average speed", "(b) Magnitude of average velocity. Are they equal?"] }),
          Q('ch11p3-12', 12, '3.12', "A hall ceiling is 25 m high. What is the maximum horizontal distance a ball thrown at 40 m s⁻¹ can travel without hitting it?"),
          Q('ch11p3-13', 13, '3.13', "A cricketer can throw a ball to a maximum horizontal distance of 100 m. How high above the ground can he throw it?"),
          Q('ch11p3-14', 14, '3.14', "A stone on an 80 cm string is whirled in a horizontal circle, making 14 revolutions in 25 s. Find the magnitude and direction of its acceleration."),
          Q('ch11p3-15', 15, '3.15', "An aircraft makes a horizontal loop of radius 1.00 km at 900 km h⁻¹. Compare its centripetal acceleration with g."),
          Q('ch11p3-16', 16, '3.16', "True or false, with reasons:", { parts: ["(a) The net acceleration in circular motion is always towards the centre", "(b) Velocity is always along the tangent to the path", "(c) The acceleration in uniform circular motion averaged over one cycle is a null vector"] }),
          Q('ch11p3-17', 17, '3.17', "The position of a particle is r = 3.0t i − 2.0t² j + 4.0 k (metres).", { parts: ["(a) Find v and a", "(b) Find the magnitude and direction of v at t = 2.0 s"] }),
          Q('ch11p3-18', 18, '3.18', "A particle starts from the origin with velocity 10.0 j m/s and constant acceleration (8.0 i + 2.0 j) m s⁻².", { parts: ["(a) When is x = 16 m, and what is y then?", "(b) What is its speed then?"] }),
          Q('ch11p3-19', 19, '3.19', "Find the magnitude and direction of i + j and i − j. What are the components of A = 2i + 3j along i + j and i − j?"),
          Q('ch11p3-20', 20, '3.20', "For any arbitrary motion in space, which relations are true? (averages over t₁ to t₂)", { parts: ["(a) v_av = ½[v(t₁) + v(t₂)]", "(b) v_av = [r(t₂) − r(t₁)]/(t₂ − t₁)", "(c) v(t) = v(0) + at", "(d) r(t) = r(0) + v(0)t + ½at²", "(e) a_av = [v(t₂) − v(t₁)]/(t₂ − t₁)"] }),
          Q('ch11p3-21', 21, '3.21', "True or false, with reasons and examples: A scalar quantity is one that", { parts: ["(a) is conserved in a process", "(b) can never take negative values", "(c) must be dimensionless", "(d) does not vary from point to point in space", "(e) has the same value for observers with different orientations of axes"] }),
          Q('ch11p3-22', 22, '3.22', "An aircraft flies at 3400 m. The angle subtended at a ground point by its positions 10.0 s apart is 30°. Find its speed.")
        ])
      ]
    }
  ]
};

// attach the redrawn figures (see public/figs-phy11.js)
const FIGS = require('./public/figs-phy11.js');
for (const c of COURSE.chapters) for (const s of c.sections) for (const q of s.questions) if (FIGS[q.id]) q.fig = FIGS[q.id];
