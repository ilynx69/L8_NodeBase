module.exports = async (url) => {
    let result = { data: [], isLoading: true, error: null };
    try {
        const response = await fetch(url);
        result.data = await response.json();
    } catch (e) {
        result.error = e.message;
    } finally {
        result.isLoading = false;
    }
    return result;
};