let motor = stepperMotor.createMotor(
DigitalPin.P0,
DigitalPin.P2,
DigitalPin.P1,
DigitalPin.P0
)
motor.moveAntiClockwise(100, stepUnit.Steps)
basic.forever(function () {
	
})
