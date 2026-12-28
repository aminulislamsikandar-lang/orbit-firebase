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
    },
    {
      no: 4, title: 'Laws of Motion', kind: 'Chapter 4',
      context: "Class 11 Physics (NCERT) Chapter 4, Laws of Motion. Newton's laws, momentum, impulse, conservation of momentum, equilibrium, tension, friction, circular motion.",
      sections: [
        sec('Exercises', 'laws of motion class 11 physics', [
          Q('ch11p4-1', 1, '4.1', "Give the magnitude and direction of the net force on:", { parts: ["(a) a raindrop falling with constant speed", "(b) a 10 g cork floating on water", "(c) a kite held stationary in the sky", "(d) a car moving at a constant 30 km/h on a rough road", "(e) a fast electron in space, far from matter and free of electric and magnetic fields"] }),
          Q('ch11p4-2', 2, '4.2', "A 0.05 kg pebble is thrown vertically upwards. Give the net force on it (g = 10 m s⁻²):", { parts: ["(a) going up", "(b) coming down", "(c) at the highest point. Do the answers change if thrown at 45°?"] }),
          Q('ch11p4-3', 3, '4.3', "Give the net force on a 0.1 kg stone (g = 10 m s⁻²):", { parts: ["(a) just after being dropped from a stationary train", "(b) from a train moving at a constant 36 km/h", "(c) from a train accelerating at 1 m s⁻²", "(d) lying on the floor of the accelerating train, at rest relative to it"] }),
          Q('ch11p4-4', 4, '4.4', "A particle of mass m on a smooth table moves in a circle at speed v, tied by a string of length l to a peg. The net force towards the centre is:", { parts: ["(i) T", "(ii) T − mv²/l", "(iii) T + mv²/l", "(iv) 0"] }),
          Q('ch11p4-5', 5, '4.5', "A retarding force of 50 N acts on a 20 kg body moving at 15 m s⁻¹. How long does it take to stop?"),
          Q('ch11p4-6', 6, '4.6', "A constant force changes the speed of a 3.0 kg body from 2.0 to 3.5 m s⁻¹ in 25 s without changing direction. Find the force."),
          Q('ch11p4-7', 7, '4.7', "Perpendicular forces of 8 N and 6 N act on a 5 kg body. Find its acceleration."),
          Q('ch11p4-8', 8, '4.8', "A three-wheeler at 36 km/h is stopped in 4.0 s. Vehicle mass 400 kg, driver 65 kg. Find the average retarding force."),
          Q('ch11p4-9', 9, '4.9', "A rocket of lift-off mass 20 000 kg starts upwards with 5.0 m s⁻². Find the initial thrust (g = 10 m s⁻²)."),
          Q('ch11p4-10', 10, '4.10', "A 0.40 kg body moving north at 10 m s⁻¹ is acted on by 8.0 N southwards for 30 s from t = 0 (x = 0). Find its position at:", { parts: ["t = −5 s", "t = 25 s", "t = 100 s"] }),
          Q('ch11p4-11', 11, '4.11', "A truck starts from rest at 2.0 m s⁻². At t = 10 s a stone is dropped from its top (6 m high). Find at t = 11 s (g = 10 m s⁻²):", { parts: ["(a) the velocity of the stone", "(b) its acceleration"] }),
          Q('ch11p4-12', 12, '4.12', "A 0.1 kg bob on a 2 m string oscillates; its speed at the mean position is 1 m s⁻¹. Give its path if the string is cut:", { parts: ["(a) at an extreme position", "(b) at the mean position"] }),
          Q('ch11p4-13', 13, '4.13', "A 70 kg man stands on a weighing scale in a lift (g = 10 m s⁻²). Find the reading when the lift:", { parts: ["(a) moves up at a uniform 10 m s⁻¹", "(b) accelerates down at 5 m s⁻²", "(c) accelerates up at 5 m s⁻²", "(d) falls freely"] }),
          Q('ch11p4-14', 14, '4.14', "The figure shows the position-time graph of a 4 kg particle. Find:", { parts: ["(a) the force for t < 0, 0 < t < 4 s and t > 4 s", "(b) the impulse at t = 0 and t = 4 s"] }),
          Q('ch11p4-15', 15, '4.15', "Bodies A (10 kg) and B (20 kg) on a smooth table are joined by a light string. A 600 N force along the string is applied to (i) A, (ii) B. Find the tension in each case."),
          Q('ch11p4-16', 16, '4.16', "Masses of 8 kg and 12 kg hang from a string over a frictionless pulley. Find the acceleration and tension (g = 10 m s⁻²)."),
          Q('ch11p4-17', 17, '4.17', "A nucleus at rest splits into two smaller nuclei. Show that they move in opposite directions."),
          Q('ch11p4-18', 18, '4.18', "Two 0.05 kg billiard balls moving at 6 m s⁻¹ in opposite directions collide and rebound at the same speed. Find the impulse on each."),
          Q('ch11p4-19', 19, '4.19', "A 100 kg gun fires a 0.020 kg shell with muzzle speed 80 m s⁻¹. Find the recoil speed."),
          Q('ch11p4-20', 20, '4.20', "A batsman deflects a 0.15 kg ball by 45° without changing its speed of 54 km/h. Find the impulse."),
          Q('ch11p4-21', 21, '4.21', "A 0.25 kg stone is whirled horizontally in a circle of radius 1.5 m at 40 rev/min. Find the tension, and the maximum speed if the string bears 200 N."),
          Q('ch11p4-22', 22, '4.22', "If the string in Exercise 4.21 breaks, how does the stone move?", { parts: ["(a) radially outwards", "(b) along the tangent from the instant of breaking", "(c) at an angle to the tangent that depends on speed"] }),
          Q('ch11p4-23', 23, '4.23', "Explain why:", { parts: ["(a) a horse cannot pull a cart and run in empty space", "(b) passengers are thrown forward when a bus stops suddenly", "(c) it is easier to pull a lawn mower than to push it", "(d) a cricketer moves his hands back while catching"] })
        ])
      ]
    },
    {
      no: 5, title: 'Work, Energy and Power', kind: 'Chapter 5',
      context: "Class 11 Physics (NCERT) Chapter 5, Work, Energy and Power. Scalar product, work-energy theorem, potential energy, conservation of mechanical energy, springs, power, collisions.",
      sections: [
        sec('Exercises', 'work energy power class 11 physics', [
          Q('ch11p5-1', 1, '5.1', "State whether the work done is positive or negative:", { parts: ["(a) by a man lifting a bucket out of a well with a rope", "(b) by gravity in the same case", "(c) by friction on a body sliding down an incline", "(d) by an applied force moving a body at uniform velocity on a rough horizontal plane", "(e) by air resistance on a pendulum bringing it to rest"] }),
          Q('ch11p5-2', 2, '5.2', "A 2 kg body at rest is pushed by a 7 N horizontal force on a table with μk = 0.1. Find in 10 s:", { parts: ["(a) work by the applied force", "(b) work by friction", "(c) work by the net force", "(d) change in kinetic energy"] }),
          Q('ch11p5-3', 3, '5.3', "For each potential energy graph, with total energy E marked, find where the particle cannot be found and the minimum total energy it must have."),
          Q('ch11p5-4', 4, '5.4', "For V(x) = kx²/2 with k = 0.5 N m⁻¹, show that a particle of total energy 1 J turns back at x = ±2 m."),
          Q('ch11p5-5', 5, '5.5', "Answer the following:", { parts: ["(a) A rocket casing burns up due to friction. At whose expense is the heat obtained?", "(b) Why is the work by gravity on a comet zero over a complete orbit?", "(c) Why does a satellite losing energy to thin air speed up as it comes closer to the earth?", "(d) In which case in the figure is more work done?"] }),
          Q('ch11p5-6', 6, '5.6', "Choose the correct alternative:", { parts: ["(a) When a conservative force does positive work, potential energy increases/decreases/is unaltered", "(b) Work done against friction is always at the cost of kinetic/potential energy", "(c) The rate of change of total momentum of a system is proportional to the external force/sum of internal forces", "(d) In an inelastic collision, the quantities unchanged are total kinetic energy/total linear momentum/total energy"] }),
          Q('ch11p5-7', 7, '5.7', "True or false, with reasons:", { parts: ["(a) In an elastic collision the momentum and energy of each body are conserved", "(b) The total energy of a system is always conserved, whatever forces act", "(c) Work over a closed loop is zero for every force", "(d) In an inelastic collision the final kinetic energy is always less than the initial"] }),
          Q('ch11p5-8', 8, '5.8', "Answer with reasons:", { parts: ["(a) Is kinetic energy conserved during the contact time of an elastic collision?", "(b) Is linear momentum conserved during that time?", "(c) What about an inelastic collision?", "(d) If the potential energy during collision depends only on the separation of centres, is it elastic?"] }),
          Q('ch11p5-9', 9, '5.9', "A body starts from rest with constant acceleration. The power delivered at time t is proportional to", { parts: ["(i) t^½", "(ii) t", "(iii) t^(3/2)", "(iv) t²"] }),
          Q('ch11p5-10', 10, '5.10', "A body moves in one direction under a source of constant power. Its displacement in time t is proportional to", { parts: ["(i) t^½", "(ii) t", "(iii) t^(3/2)", "(iv) t²"] }),
          Q('ch11p5-11', 11, '5.11', "A force F = −i + 2j + 3k N moves a body 4 m along the z-axis. Find the work done."),
          Q('ch11p5-12', 12, '5.12', "An electron has kinetic energy 10 keV and a proton 100 keV. Which is faster? Find the ratio of speeds."),
          Q('ch11p5-13', 13, '5.13', "A raindrop of radius 2 mm falls 500 m, reaching terminal speed at half height. Find the work by gravity in each half and by the resistive force in all, if it lands at 10 m s⁻¹."),
          Q('ch11p5-14', 14, '5.14', "A gas molecule hits a wall at 200 m s⁻¹, 30° to the normal, and rebounds at the same speed. Is momentum conserved? Is the collision elastic?"),
          Q('ch11p5-15', 15, '5.15', "A pump fills a 30 m³ tank, 40 m up, in 15 min. Its efficiency is 30%. Find the electric power used."),
          Q('ch11p5-16', 16, '5.16', "Ball 1 moving at speed V hits head-on two identical touching balls 2 and 3 at rest. If the collision is elastic, which result is possible?"),
          Q('ch11p5-17', 17, '5.17', "Pendulum bob A, released from 30° to the vertical, hits an identical bob B at rest on a table. How high does A rise after the elastic collision?"),
          Q('ch11p5-18', 18, '5.18', "A pendulum of length 1.5 m is released from the horizontal. It loses 5% of its energy to air. Find the speed at the lowest point."),
          Q('ch11p5-19', 19, '5.19', "A 300 kg trolley with a 25 kg sandbag moves at 27 km/h on a frictionless track. Sand leaks at 0.05 kg s⁻¹. Find the speed after the bag is empty."),
          Q('ch11p5-20', 20, '5.20', "A 0.5 kg body moves with v = a x^(3/2), a = 5 m^(−1/2) s⁻¹. Find the work done from x = 0 to 2 m."),
          Q('ch11p5-21', 21, '5.21', "Windmill blades sweep area A in wind of speed v.", { parts: ["(a) Mass of air passing in time t?", "(b) Its kinetic energy?", "(c) Power produced at 25% efficiency if A = 30 m², v = 36 km/h, density 1.2 kg m⁻³?"] }),
          Q('ch11p5-22', 22, '5.22', "A dieter lifts 10 kg through 0.5 m one thousand times.", { parts: ["(a) Work done against gravity?", "(b) Fat used, if it gives 3.8 × 10⁷ J/kg at 20% efficiency?"] }),
          Q('ch11p5-23', 23, '5.23', "A family uses 8 kW. Sunlight gives 200 W m⁻² and 20% can be converted.", { parts: ["(a) What area is needed?", "(b) Compare it with a house roof"] })
        ])
      ]
    },
    {
      no: 6, title: 'System of Particles and Rotational Motion', kind: 'Chapter 6',
      context: "Class 11 Physics (NCERT) Chapter 6, System of Particles and Rotational Motion. Centre of mass, vector product, torque, angular momentum, equilibrium, moment of inertia, rotation.",
      sections: [
        sec('Exercises', 'system of particles rotational motion class 11 physics', [
          Q('ch11p6-1', 1, '6.1', "Give the location of the centre of mass of a uniform (i) sphere, (ii) cylinder, (iii) ring and (iv) cube. Must it lie inside the body?"),
          Q('ch11p6-2', 2, '6.2', "In HCl the nuclei are about 1.27 Å apart and chlorine is 35.5 times as massive as hydrogen. Locate the centre of mass."),
          Q('ch11p6-3', 3, '6.3', "A child sits at one end of a long trolley moving at speed V on a smooth floor, then runs about on it. What is the speed of the centre of mass of the system?"),
          Q('ch11p6-4', 4, '6.4', "Show that the area of the triangle formed by vectors a and b is half the magnitude of a × b."),
          Q('ch11p6-5', 5, '6.5', "Show that a · (b × c) equals in magnitude the volume of the parallelepiped formed on a, b and c."),
          Q('ch11p6-6', 6, '6.6', "Find the components of angular momentum l = r × p of a particle. Show that for motion in the x-y plane only the z-component exists."),
          Q('ch11p6-7', 7, '6.7', "Two particles of mass m and speed v move in opposite directions on parallel lines d apart. Show that the total angular momentum is the same about any point."),
          Q('ch11p6-8', 8, '6.8', "A non-uniform bar of weight W and length 2 m hangs at rest from two strings making 36.9° and 53.1° with the vertical. Find the distance d of its centre of gravity from the left end."),
          Q('ch11p6-9', 9, '6.9', "A car of mass 1800 kg has axles 1.8 m apart and its centre of gravity 1.05 m behind the front axle. Find the ground force on each front and back wheel."),
          Q('ch11p6-10', 10, '6.10', "Equal torques act on a hollow cylinder and a solid sphere of the same mass and radius. Which gains the greater angular speed in a given time?"),
          Q('ch11p6-11', 11, '6.11', "A solid cylinder of mass 20 kg and radius 0.25 m rotates at 100 rad s⁻¹ about its axis. Find its rotational kinetic energy and angular momentum."),
          Q('ch11p6-12', 12, '6.12', "A child with outstretched arms is on a frictionless turntable rotating at 40 rev/min.", { parts: ["(a) Find the angular speed when folding the arms reduces the moment of inertia to 2/5", "(b) Show that the kinetic energy increases and explain why"] }),
          Q('ch11p6-13', 13, '6.13', "A rope wound round a hollow cylinder of mass 3 kg and radius 40 cm is pulled with 30 N. Find the angular and linear accelerations (no slipping)."),
          Q('ch11p6-14', 14, '6.14', "A torque of 180 N m keeps a rotor at 200 rad s⁻¹. Find the engine power (100% efficient)."),
          Q('ch11p6-15', 15, '6.15', "A hole of radius R/2, centred R/2 from the centre, is cut from a uniform disc of radius R. Locate the centre of gravity of the rest."),
          Q('ch11p6-16', 16, '6.16', "A metre stick balances at its centre. With two 5 g coins at the 12.0 cm mark it balances at 45.0 cm. Find its mass."),
          Q('ch11p6-17', 17, '6.17', "An oxygen molecule has mass 5.30 × 10⁻²⁶ kg and moment of inertia 1.94 × 10⁻⁴⁶ kg m². Its mean speed is 500 m/s and rotational kinetic energy is two thirds of translational. Find its average angular velocity.")
        ])
      ]
    },
    {
      no: 8, title: 'Mechanical Properties of Solids', kind: 'Chapter 8',
      context: "Class 11 Physics (NCERT) Chapter 8, Mechanical Properties of Solids. Stress, strain, Hooke's law, Young's, shear and bulk moduli, stress-strain curve.",
      sections: [
        sec('Exercises', 'mechanical properties of solids class 11 physics', [
          Q('ch11p8-1', 1, '8.1', "A steel wire (length 4.7 m, area 3.0 × 10⁻⁵ m²) and a copper wire (length 3.5 m, area 4.0 × 10⁻⁵ m²) stretch equally under the same load. Find the ratio of Young’s modulus of steel to that of copper."),
          Q('ch11p8-2', 2, '8.2', "The figure shows the stress-strain curve of a material. Find:", { parts: ["(a) Young’s modulus", "(b) the approximate yield strength"] }),
          Q('ch11p8-3', 3, '8.3', "Stress-strain graphs of materials A and B are drawn to the same scale.", { parts: ["(a) Which has the greater Young’s modulus?", "(b) Which is stronger?"] }),
          Q('ch11p8-4', 4, '8.4', "True or false, with reasons:", { parts: ["(a) Young’s modulus of rubber is greater than that of steel", "(b) The stretching of a coil is determined by its shear modulus"] }),
          Q('ch11p8-5', 5, '8.5', "Two wires of diameter 0.25 cm, one steel (1.5 m) and one brass (1.0 m), are loaded as shown. Find their elongations."),
          Q('ch11p8-6', 6, '8.6', "One face of a 10 cm aluminium cube is fixed to a wall and 100 kg is hung from the opposite face. Shear modulus = 25 GPa. Find the vertical deflection."),
          Q('ch11p8-7', 7, '8.7', "Four identical hollow mild steel columns (radii 30 cm and 60 cm) support 50 000 kg equally. Find the compressional strain of each."),
          Q('ch11p8-8', 8, '8.8', "A copper piece of cross-section 15.2 mm × 19.1 mm is pulled elastically with 44 500 N. Find the strain."),
          Q('ch11p8-9', 9, '8.9', "A steel cable of radius 1.5 cm supports a chairlift. The stress must not exceed 10⁸ N m⁻². Find the maximum load."),
          Q('ch11p8-10', 10, '8.10', "A 15 kg rigid bar hangs symmetrically from three 2.0 m wires, copper at the ends and iron in the middle. Find the ratio of diameters for equal tension."),
          Q('ch11p8-11', 11, '8.11', "A 14.5 kg mass on a 1.0 m steel wire (area 0.065 cm²) is whirled in a vertical circle at 2 rev/s at the bottom. Find the elongation at the lowest point."),
          Q('ch11p8-12', 12, '8.12', "Water: initial volume 100.0 L, final 100.5 L, pressure increase 100.0 atm. Find its bulk modulus, compare with air at constant temperature and explain."),
          Q('ch11p8-13', 13, '8.13', "Find the density of water at a depth where the pressure is 80.0 atm. Surface density = 1.03 × 10³ kg m⁻³."),
          Q('ch11p8-14', 14, '8.14', "Find the fractional change in volume of a glass slab under a hydraulic pressure of 10 atm."),
          Q('ch11p8-15', 15, '8.15', "Find the volume contraction of a solid copper cube of edge 10 cm under 7.0 × 10⁶ Pa."),
          Q('ch11p8-16', 16, '8.16', "How much must the pressure on a litre of water change to compress it by 0.10%?")
        ])
      ]
    },
    {
      no: 9, title: 'Mechanical Properties of Fluids', kind: 'Chapter 9',
      context: "Class 11 Physics (NCERT) Chapter 9, Mechanical Properties of Fluids. Pressure, Pascal's law, Bernoulli's principle, viscosity, surface tension, capillarity.",
      sections: [
        sec('Exercises', 'mechanical properties of fluids class 11 physics', [
          Q('ch11p9-1', 1, '9.1', "Explain why:", { parts: ["(a) blood pressure is greater at the feet than at the brain", "(b) atmospheric pressure halves by about 6 km although the atmosphere is over 100 km high", "(c) hydrostatic pressure is a scalar although it is force per area"] }),
          Q('ch11p9-2', 2, '9.2', "Explain why:", { parts: ["(a) the angle of contact of mercury with glass is obtuse and of water is acute", "(b) water spreads on clean glass but mercury forms drops", "(c) surface tension is independent of the surface area", "(d) water with detergent should have small angles of contact", "(e) a drop free of external forces is spherical"] }),
          Q('ch11p9-3', 3, '9.3', "Fill in the blanks:", { parts: ["(a) Surface tension of liquids generally ___ with temperature", "(b) Viscosity of gases ___ with temperature, of liquids ___", "(c) Shearing force is proportional to ___ for solids and ___ for fluids", "(d) Increase of flow speed at a constriction follows ___", "(e) Turbulence for a wind tunnel model occurs at a ___ speed than for a real plane"] }),
          Q('ch11p9-4', 4, '9.4', "Explain why:", { parts: ["(a) to keep a paper horizontal you should blow over it", "(b) fast jets come out between fingers closing a tap", "(c) needle size controls flow better than thumb pressure", "(d) fluid leaving a hole gives the vessel a backward thrust", "(e) a spinning cricket ball does not follow a parabola"] }),
          Q('ch11p9-5', 5, '9.5', "A 50 kg girl balances on one circular heel of diameter 1.0 cm. Find the pressure on the floor."),
          Q('ch11p9-6', 6, '9.6', "Pascal made a barometer with French wine of density 984 kg m⁻³. Find the height of the column at normal atmospheric pressure."),
          Q('ch11p9-7', 7, '9.7', "An off-shore structure withstands 10⁹ Pa. Is it suitable over an oil well in an ocean 3 km deep?"),
          Q('ch11p9-8', 8, '9.8', "A hydraulic lift raises cars up to 3000 kg on a piston of area 425 cm². What maximum pressure must the smaller piston bear?"),
          Q('ch11p9-9', 9, '9.9', "In a U-tube, mercury levels are equal with 10.0 cm of water in one arm and 12.5 cm of spirit in the other. Find the specific gravity of spirit."),
          Q('ch11p9-10', 10, '9.10', "In Exercise 9.9, 15.0 cm more of water and of spirit are poured into their arms. Find the difference in mercury levels (specific gravity of mercury 13.6)."),
          Q('ch11p9-11', 11, '9.11', "Can Bernoulli’s equation describe the flow of water through a river rapid?"),
          Q('ch11p9-12', 12, '9.12', "Does it matter if gauge pressures are used instead of absolute pressures in Bernoulli’s equation?"),
          Q('ch11p9-13', 13, '9.13', "Glycerine (density 1.3 × 10³ kg m⁻³, η = 0.83 Pa s) flows through a tube of length 1.5 m and radius 1.0 cm at 4.0 × 10⁻³ kg s⁻¹. Find the pressure difference."),
          Q('ch11p9-14', 14, '9.14', "Air speeds over the upper and lower surfaces of a model wing are 70 and 63 m s⁻¹. Area 2.5 m², density 1.3 kg m⁻³. Find the lift."),
          Q('ch11p9-15', 15, '9.15', "Figures (a) and (b) show steady flow of a non-viscous liquid. Which is incorrect and why?"),
          Q('ch11p9-16', 16, '9.16', "A spray pump tube of area 8.0 cm² has 40 holes of diameter 1.0 mm. Liquid moves in the tube at 1.5 m/min. Find the ejection speed."),
          Q('ch11p9-17', 17, '9.17', "A soap film on a U-shaped wire holds a slider of length 30 cm with total weight 1.5 × 10⁻² N. Find the surface tension."),
          Q('ch11p9-18', 18, '9.18', "A film in figure (a) supports 4.5 × 10⁻² N. What weight do films in (b) and (c) support?"),
          Q('ch11p9-19', 19, '9.19', "Find the pressure inside a mercury drop of radius 3.00 mm (S = 4.65 × 10⁻¹ N m⁻¹, atmospheric pressure 1.01 × 10⁵ Pa), and the excess pressure."),
          Q('ch11p9-20', 20, '9.20', "Find the excess pressure in a soap bubble of radius 5.00 mm (S = 2.50 × 10⁻² N m⁻¹). Find the pressure in an air bubble of the same size 40.0 cm deep in soap solution of relative density 1.20.")
        ])
      ]
    }
  ]
};

// attach the redrawn figures (see public/figs-phy11.js)
const FIGS = require('./public/figs-phy11.js');
for (const c of COURSE.chapters) for (const s of c.sections) for (const q of s.questions) if (FIGS[q.id]) q.fig = FIGS[q.id];
