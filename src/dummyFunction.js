export const calculateOverTime = (hours, rate) => {
    if(hours <= 40) {
        return 0;
    }

    return (hours - 40) * rate;
}